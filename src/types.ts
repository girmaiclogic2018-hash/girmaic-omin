export type UserRole = 'Owner' | 'Administrator' | 'Manager' | 'Sales' | 'Finance' | 'Viewer';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  organizationId: string;
  avatar?: string;
}

export interface Organization {
  id: string;
  name: string;
  tagline: string;
  country: string;
  currency: string; // e.g. 'ETB', 'USD', 'EUR'
  taxRate: number; // e.g. 0.15 (15% VAT)
  address: string;
  phone: string;
  email: string;
  subscriptionPlan: 'Starter' | 'Professional' | 'Business' | 'Enterprise';
}

export interface Customer {
  id: string;
  organizationId: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  address: string;
  category: 'Enterprise' | 'SME' | 'Government' | 'NGO' | 'Retail';
  status: 'Active' | 'Inactive' | 'Archived';
  notes: string;
  createdAt: string;
}

export interface Product {
  id: string;
  organizationId: string;
  sku: string;
  name: string;
  description: string;
  category: string;
  unit: string;
  unitPrice: number;
  currency: string;
  status: 'Available' | 'Low Stock' | 'Out of Stock' | 'Discontinued';
  createdAt: string;
}

export type QuotationStatus = 'Draft' | 'Pending Approval' | 'Approved' | 'Rejected' | 'Sent' | 'Accepted' | 'Expired' | 'Cancelled';

export interface QuotationItem {
  productId: string;
  productName: string;
  sku: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface Quotation {
  id: string;
  organizationId: string;
  quoteNumber: string;
  customerId: string;
  customerName: string;
  issueDate: string;
  expiryDate: string;
  items: QuotationItem[];
  subtotal: number;
  discountPercentage: number;
  discountAmount: number;
  taxPercentage: number;
  taxAmount: number;
  total: number;
  currency: string;
  status: QuotationStatus;
  notes: string;
  createdBy: string;
  createdAt: string;
}

export type OrderStatus = 'New' | 'Confirmed' | 'Processing' | 'Completed' | 'Cancelled';

export interface Order {
  id: string;
  organizationId: string;
  orderNumber: string;
  quotationId?: string;
  customerId: string;
  customerName: string;
  orderDate: string;
  expectedDeliveryDate: string;
  items: QuotationItem[];
  total: number;
  currency: string;
  status: OrderStatus;
  internalNotes: string;
  createdAt: string;
}

export type InvoicePaymentStatus = 'Unpaid' | 'Partially Paid' | 'Paid' | 'Overdue' | 'Cancelled';

export interface Invoice {
  id: string;
  organizationId: string;
  invoiceNumber: string;
  orderId?: string;
  customerId: string;
  customerName: string;
  issueDate: string;
  dueDate: string;
  amount: number;
  paidAmount: number;
  currency: string;
  paymentStatus: InvoicePaymentStatus;
  notes: string;
  createdAt: string;
}

export interface ApprovalRequest {
  id: string;
  organizationId: string;
  type: 'Quotation' | 'Discount' | 'Price Change' | 'Invoice Remittance';
  title: string;
  description: string;
  requestedBy: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  targetId: string;
  createdAt: string;
  resolvedAt?: string;
  resolvedBy?: string;
}

export interface AuditLog {
  id: string;
  organizationId: string;
  userId: string;
  userName: string;
  action: string;
  recordType: string;
  recordId: string;
  previousState?: any;
  newState?: any;
  timestamp: string;
}

export interface AIMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  actionCard?: {
    type: 'draft_quote' | 'customer_summary' | 'reminder_draft' | 'performance_report';
    data?: any;
  };
}
