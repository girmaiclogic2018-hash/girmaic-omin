import { Organization, UserProfile, Customer, Product, Quotation, Order, Invoice, ApprovalRequest, AuditLog } from '../types';

export const INITIAL_ORGANIZATION: Organization = {
  id: 'org-addis-tech-01',
  name: 'Addis Tech Solutions PLC',
  tagline: 'Digital Transformation & Enterprise Cloud Infrastructure',
  country: 'Ethiopia',
  currency: 'ETB',
  taxRate: 0.15, // 15% VAT
  address: 'Bole Road, Mega House 4th Floor, Addis Ababa, Ethiopia',
  phone: '+251 11 552 4890',
  email: 'contact@addistechsolutions.et',
  subscriptionPlan: 'Professional',
};

export const INITIAL_USERS: UserProfile[] = [
  {
    id: 'usr-01',
    name: 'Ato Girma Bekele',
    email: 'girma@addistechsolutions.et',
    role: 'Owner',
    organizationId: 'org-addis-tech-01',
  },
  {
    id: 'usr-02',
    name: 'Tigist Alemayehu',
    email: 'tigist@addistechsolutions.et',
    role: 'Administrator',
    organizationId: 'org-addis-tech-01',
  },
  {
    id: 'usr-03',
    name: 'Dawit Mekonnen',
    email: 'dawit@addistechsolutions.et',
    role: 'Sales',
    organizationId: 'org-addis-tech-01',
  },
  {
    id: 'usr-04',
    name: 'Hanna Tesfaye',
    email: 'hanna@addistechsolutions.et',
    role: 'Finance',
    organizationId: 'org-addis-tech-01',
  }
];

export const INITIAL_CUSTOMERS: Customer[] = [
  {
    id: 'cust-01',
    organizationId: 'org-addis-tech-01',
    name: 'Ato Yohannes Tadesse',
    company: 'Ethio Coffee Exporters S.C.',
    email: 'yohannes@ethiocoffee.et',
    phone: '+251 91 123 4567',
    address: 'Kazanchis, Kirkos Subcity, Addis Ababa',
    category: 'Enterprise',
    status: 'Active',
    notes: 'Key client for cloud ERP integration and high-speed enterprise connectivity.',
    createdAt: '2026-01-15T10:00:00Z',
  },
  {
    id: 'cust-02',
    organizationId: 'org-addis-tech-01',
    name: 'W/ro Muluwork Kebede',
    company: 'Abyssinia Agro-Processing PLC',
    email: 'muluwork@abyssiniaagro.et',
    phone: '+251 92 345 6789',
    address: 'Piassa, Arada Subcity, Addis Ababa',
    category: 'SME',
    status: 'Active',
    notes: 'Interested in automated inventory and billing workflow modules.',
    createdAt: '2026-01-20T11:30:00Z',
  },
  {
    id: 'cust-03',
    organizationId: 'org-addis-tech-01',
    name: 'Dr. Samuel Kassa',
    company: 'Federal Ministry of Innovation & Technology',
    email: 'samuel.kassa@mint.gov.et',
    phone: '+251 11 122 3344',
    address: 'Arat Kilo, Yeka Subcity, Addis Ababa',
    category: 'Government',
    status: 'Active',
    notes: 'Long-term digital infrastructure partner for public sector digitization.',
    createdAt: '2026-02-01T09:15:00Z',
  },
  {
    id: 'cust-04',
    organizationId: 'org-addis-tech-01',
    name: 'Daniel Berhane',
    company: 'Horn of Africa Logistics PLC',
    email: 'daniel@hornlogistics.et',
    phone: '+251 93 456 7890',
    address: 'Gerji Mebrat Hail, Addis Ababa',
    category: 'SME',
    status: 'Active',
    notes: 'Fleet management software deployment project.',
    createdAt: '2026-02-10T14:20:00Z',
  }
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-01',
    organizationId: 'org-addis-tech-01',
    sku: 'SKU-ERP-001',
    name: 'OmniCloud Enterprise ERP Suite (Annual License)',
    description: 'Comprehensive business management system including inventory, payroll, and financials.',
    category: 'Software Licenses',
    unit: 'License',
    unitPrice: 185000,
    currency: 'ETB',
    status: 'Available',
    createdAt: '2026-01-01T00:00:00Z',
  },
  {
    id: 'prod-02',
    organizationId: 'org-addis-tech-01',
    sku: 'SKU-POS-002',
    name: 'OmniPOS Hardware Terminal & Software Bundle',
    description: 'Touchscreen POS terminal with thermal receipt printer and offline synchronization.',
    category: 'Hardware & POS',
    unit: 'Unit',
    unitPrice: 45000,
    currency: 'ETB',
    status: 'Available',
    createdAt: '2026-01-01T00:00:00Z',
  },
  {
    id: 'prod-03',
    organizationId: 'org-addis-tech-01',
    sku: 'SKU-SEC-003',
    name: 'CyberShield Enterprise Firewall & Security Audit',
    description: 'Full perimeter security setup, vulnerability assessment, and 1-year monitoring.',
    category: 'Cybersecurity',
    unit: 'Project',
    unitPrice: 95000,
    currency: 'ETB',
    status: 'Available',
    createdAt: '2026-01-01T00:00:00Z',
  },
  {
    id: 'prod-04',
    organizationId: 'org-addis-tech-01',
    sku: 'SKU-SRV-004',
    name: 'Digital Operations Consultancy & Training',
    description: 'On-site staff training and workflow optimization by senior engineers.',
    category: 'Professional Services',
    unit: 'Day',
    unitPrice: 12500,
    currency: 'ETB',
    status: 'Available',
    createdAt: '2026-01-01T00:00:00Z',
  }
];

export const INITIAL_QUOTATIONS: Quotation[] = [
  {
    id: 'quote-01',
    organizationId: 'org-addis-tech-01',
    quoteNumber: 'QT-2026-001',
    customerId: 'cust-01',
    customerName: 'Ethio Coffee Exporters S.C.',
    issueDate: '2026-02-15',
    expiryDate: '2026-03-15',
    items: [
      {
        productId: 'prod-01',
        productName: 'OmniCloud Enterprise ERP Suite (Annual License)',
        sku: 'SKU-ERP-001',
        quantity: 1,
        unitPrice: 185000,
        total: 185000,
      },
      {
        productId: 'prod-04',
        productName: 'Digital Operations Consultancy & Training',
        sku: 'SKU-SRV-004',
        quantity: 5,
        unitPrice: 12500,
        total: 62500,
      }
    ],
    subtotal: 247500,
    discountPercentage: 5,
    discountAmount: 12375,
    taxPercentage: 15,
    taxAmount: 35268.75,
    total: 270393.75,
    currency: 'ETB',
    status: 'Approved',
    notes: 'Includes 5 days of on-site staff training and custom export documentation templates.',
    createdBy: 'Dawit Mekonnen',
    createdAt: '2026-02-15T10:30:00Z',
  },
  {
    id: 'quote-02',
    organizationId: 'org-addis-tech-01',
    quoteNumber: 'QT-2026-002',
    customerId: 'cust-02',
    customerName: 'Abyssinia Agro-Processing PLC',
    issueDate: '2026-02-18',
    expiryDate: '2026-03-18',
    items: [
      {
        productId: 'prod-02',
        productName: 'OmniPOS Hardware Terminal & Software Bundle',
        sku: 'SKU-POS-002',
        quantity: 3,
        unitPrice: 45000,
        total: 135000,
      }
    ],
    subtotal: 135000,
    discountPercentage: 0,
    discountAmount: 0,
    taxPercentage: 15,
    taxAmount: 20250,
    total: 155250,
    currency: 'ETB',
    status: 'Pending Approval',
    notes: 'Standard warranty included for 12 months.',
    createdBy: 'Dawit Mekonnen',
    createdAt: '2026-02-18T14:00:00Z',
  }
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ord-01',
    organizationId: 'org-addis-tech-01',
    orderNumber: 'ORD-2026-001',
    quotationId: 'quote-01',
    customerId: 'cust-01',
    customerName: 'Ethio Coffee Exporters S.C.',
    orderDate: '2026-02-16',
    expectedDeliveryDate: '2026-02-28',
    items: [
      {
        productId: 'prod-01',
        productName: 'OmniCloud Enterprise ERP Suite (Annual License)',
        sku: 'SKU-ERP-001',
        quantity: 1,
        unitPrice: 185000,
        total: 185000,
      },
      {
        productId: 'prod-04',
        productName: 'Digital Operations Consultancy & Training',
        sku: 'SKU-SRV-004',
        quantity: 5,
        unitPrice: 12500,
        total: 62500,
      }
    ],
    total: 270393.75,
    currency: 'ETB',
    status: 'Processing',
    internalNotes: 'Server deployment initiated in cloud region. Training scheduled for next week.',
    createdAt: '2026-02-16T11:00:00Z',
  }
];

export const INITIAL_INVOICES: Invoice[] = [
  {
    id: 'inv-01',
    organizationId: 'org-addis-tech-01',
    invoiceNumber: 'INV-2026-001',
    orderId: 'ord-01',
    customerId: 'cust-01',
    customerName: 'Ethio Coffee Exporters S.C.',
    issueDate: '2026-02-16',
    dueDate: '2026-03-16',
    amount: 270393.75,
    paidAmount: 100000,
    currency: 'ETB',
    paymentStatus: 'Partially Paid',
    notes: 'Advance payment of 100,000 ETB received via Bank Transfer (CBE).',
    createdAt: '2026-02-16T11:30:00Z',
  }
];

export const INITIAL_APPROVALS: ApprovalRequest[] = [
  {
    id: 'appr-01',
    organizationId: 'org-addis-tech-01',
    type: 'Discount',
    title: '5% Special Discount on QT-2026-001',
    description: 'Sales representative requested a 5% promotional discount for key enterprise client Ethio Coffee Exporters.',
    requestedBy: 'Dawit Mekonnen',
    status: 'Approved',
    targetId: 'quote-01',
    createdAt: '2026-02-15T10:10:00Z',
    resolvedAt: '2026-02-15T10:20:00Z',
    resolvedBy: 'Ato Girma Bekele',
  },
  {
    id: 'appr-02',
    organizationId: 'org-addis-tech-01',
    type: 'Quotation',
    title: 'Approval for QT-2026-002 (Abyssinia Agro)',
    description: 'Quotation for 3 OmniPOS terminals amounting to 155,250 ETB including VAT.',
    requestedBy: 'Dawit Mekonnen',
    status: 'Pending',
    targetId: 'quote-02',
    createdAt: '2026-02-18T14:05:00Z',
  }
];

export const INITIAL_AUDIT_LOGS: AuditLog[] = [
  {
    id: 'audit-01',
    organizationId: 'org-addis-tech-01',
    userId: 'usr-01',
    userName: 'Ato Girma Bekele',
    action: 'APPROVED_DISCOUNT',
    recordType: 'Quotation',
    recordId: 'quote-01',
    previousState: { status: 'Draft' },
    newState: { status: 'Approved', discount: '5%' },
    timestamp: '2026-02-15T10:20:00Z',
  },
  {
    id: 'audit-02',
    organizationId: 'org-addis-tech-01',
    userId: 'usr-03',
    userName: 'Dawit Mekonnen',
    action: 'CREATED_QUOTATION',
    recordType: 'Quotation',
    recordId: 'quote-02',
    newState: { quoteNumber: 'QT-2026-002', total: 155250 },
    timestamp: '2026-02-18T14:00:00Z',
  }
];
