import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  Organization, UserProfile, Customer, Product, Quotation, 
  Order, Invoice, ApprovalRequest, AuditLog, AIMessage, QuotationItem 
} from '../types';
import { 
  INITIAL_ORGANIZATION, INITIAL_USERS, INITIAL_CUSTOMERS, 
  INITIAL_PRODUCTS, INITIAL_QUOTATIONS, INITIAL_ORDERS, 
  INITIAL_INVOICES, INITIAL_APPROVALS, INITIAL_AUDIT_LOGS 
} from '../data/mockData';

export type AppView = 
  | 'landing' 
  | 'dashboard' 
  | 'customers' 
  | 'products' 
  | 'quotations' 
  | 'orders' 
  | 'invoices' 
  | 'ai_assistant' 
  | 'approvals' 
  | 'reports' 
  | 'subscription' 
  | 'settings' 
  | 'help';

interface AppContextType {
  view: AppView;
  setView: (v: AppView) => void;
  organization: Organization;
  setOrganization: React.Dispatch<React.SetStateAction<Organization>>;
  currentUser: UserProfile | null;
  setCurrentUser: (user: UserProfile | null) => void;
  users: UserProfile[];
  customers: Customer[];
  products: Product[];
  quotations: Quotation[];
  orders: Order[];
  invoices: Invoice[];
  approvals: ApprovalRequest[];
  auditLogs: AuditLog[];
  aiMessages: AIMessage[];
  
  // Actions
  login: (email: string, role?: string) => void;
  logout: () => void;
  addCustomer: (data: Omit<Customer, 'id' | 'organizationId' | 'createdAt'>) => void;
  updateCustomer: (id: string, data: Partial<Customer>) => void;
  deleteCustomer: (id: string) => void;

  addProduct: (data: Omit<Product, 'id' | 'organizationId' | 'createdAt'>) => void;
  updateProduct: (id: string, data: Partial<Product>) => void;
  deleteProduct: (id: string) => void;

  createQuotation: (data: {
    customerId: string;
    issueDate: string;
    expiryDate: string;
    items: QuotationItem[];
    discountPercentage: number;
    notes: string;
  }) => Quotation;
  updateQuotationStatus: (id: string, status: Quotation['status']) => void;

  createOrderFromQuotation: (quotationId: string, expectedDeliveryDate: string, internalNotes: string) => Order;
  updateOrderStatus: (id: string, status: Order['status']) => void;

  createInvoice: (orderId: string, dueDate: string, notes: string) => Invoice;
  updateInvoicePayment: (id: string, paidAmount: number, paymentStatus: Invoice['paymentStatus']) => void;

  resolveApproval: (id: string, status: 'Approved' | 'Rejected') => void;
  sendAIMessage: (text: string, actionCard?: any) => Promise<void>;
  clearAIChat: () => void;
  updateOrganizationSettings: (settings: Partial<Organization>) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [view, setView] = useState<AppView>('landing');
  
  // Load from localStorage or defaults
  const [organization, setOrganization] = useState<Organization>(() => {
    const saved = localStorage.getItem('girmaic_org');
    return saved ? JSON.parse(saved) : INITIAL_ORGANIZATION;
  });

  const [currentUser, setCurrentUser] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('girmaic_user');
    return saved ? JSON.parse(saved) : INITIAL_USERS[0]; // Default logged in as Owner for demo readiness
  });

  const [users] = useState<UserProfile[]>(INITIAL_USERS);

  const [customers, setCustomers] = useState<Customer[]>(() => {
    const saved = localStorage.getItem('girmaic_customers');
    return saved ? JSON.parse(saved) : INITIAL_CUSTOMERS;
  });

  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('girmaic_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [quotations, setQuotations] = useState<Quotation[]>(() => {
    const saved = localStorage.getItem('girmaic_quotations');
    return saved ? JSON.parse(saved) : INITIAL_QUOTATIONS;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('girmaic_orders');
    return saved ? JSON.parse(saved) : INITIAL_ORDERS;
  });

  const [invoices, setInvoices] = useState<Invoice[]>(() => {
    const saved = localStorage.getItem('girmaic_invoices');
    return saved ? JSON.parse(saved) : INITIAL_INVOICES;
  });

  const [approvals, setApprovals] = useState<ApprovalRequest[]>(() => {
    const saved = localStorage.getItem('girmaic_approvals');
    return saved ? JSON.parse(saved) : INITIAL_APPROVALS;
  });

  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(() => {
    const saved = localStorage.getItem('girmaic_audit');
    return saved ? JSON.parse(saved) : INITIAL_AUDIT_LOGS;
  });

  const [aiMessages, setAiMessages] = useState<AIMessage[]>([
    {
      id: 'ai-init',
      sender: 'assistant',
      text: `Hello ${currentUser?.name || 'Ato/Wro'}, I am GIRMAIC OMNIBRAIN™, your intelligent business operations assistant. I have reviewed your current records: ${customers.length} active customers, ${quotations.length} quotations, and ${invoices.length} invoices. How can I assist your operations today?`,
      timestamp: new Date().toISOString()
    }
  ]);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('girmaic_org', JSON.stringify(organization));
  }, [organization]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('girmaic_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('girmaic_user');
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('girmaic_customers', JSON.stringify(customers));
    localStorage.setItem('girmaic_products', JSON.stringify(products));
    localStorage.setItem('girmaic_quotations', JSON.stringify(quotations));
    localStorage.setItem('girmaic_orders', JSON.stringify(orders));
    localStorage.setItem('girmaic_invoices', JSON.stringify(invoices));
    localStorage.setItem('girmaic_approvals', JSON.stringify(approvals));
    localStorage.setItem('girmaic_audit', JSON.stringify(auditLogs));
  }, [customers, products, quotations, orders, invoices, approvals, auditLogs]);

  const login = (email: string, role?: string) => {
    const found = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (found) {
      setCurrentUser(found);
    } else {
      // Create new user profile
      const newUser: UserProfile = {
        id: `usr-${Date.now()}`,
        name: email.split('@')[0],
        email,
        role: (role as any) || 'Manager',
        organizationId: organization.id
      };
      setCurrentUser(newUser);
    }
    setView('dashboard');
  };

  const logout = () => {
    setCurrentUser(null);
    setView('landing');
  };

  const logAudit = (action: string, recordType: string, recordId: string, prev?: any, next?: any) => {
    if (!currentUser) return;
    const newLog: AuditLog = {
      id: `audit-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      organizationId: organization.id,
      userId: currentUser.id,
      userName: currentUser.name,
      action,
      recordType,
      recordId,
      previousState: prev,
      newState: next,
      timestamp: new Date().toISOString()
    };
    setAuditLogs(prevLogs => [newLog, ...prevLogs]);
  };

  const addCustomer = (data: Omit<Customer, 'id' | 'organizationId' | 'createdAt'>) => {
    const newCust: Customer = {
      ...data,
      id: `cust-${Date.now()}`,
      organizationId: organization.id,
      createdAt: new Date().toISOString()
    };
    setCustomers(prev => [newCust, ...prev]);
    logAudit('CREATE_CUSTOMER', 'Customer', newCust.id, undefined, newCust);
  };

  const updateCustomer = (id: string, data: Partial<Customer>) => {
    setCustomers(prev => prev.map(c => {
      if (c.id === id) {
        const updated = { ...c, ...data };
        logAudit('UPDATE_CUSTOMER', 'Customer', id, c, updated);
        return updated;
      }
      return c;
    }));
  };

  const deleteCustomer = (id: string) => {
    const target = customers.find(c => c.id === id);
    setCustomers(prev => prev.filter(c => c.id !== id));
    logAudit('DELETE_CUSTOMER', 'Customer', id, target, undefined);
  };

  const addProduct = (data: Omit<Product, 'id' | 'organizationId' | 'createdAt'>) => {
    const newProd: Product = {
      ...data,
      id: `prod-${Date.now()}`,
      organizationId: organization.id,
      createdAt: new Date().toISOString()
    };
    setProducts(prev => [newProd, ...prev]);
    logAudit('CREATE_PRODUCT', 'Product', newProd.id, undefined, newProd);
  };

  const updateProduct = (id: string, data: Partial<Product>) => {
    setProducts(prev => prev.map(p => {
      if (p.id === id) {
        const updated = { ...p, ...data };
        logAudit('UPDATE_PRODUCT', 'Product', id, p, updated);
        return updated;
      }
      return p;
    }));
  };

  const deleteProduct = (id: string) => {
    const target = products.find(p => p.id === id);
    setProducts(prev => prev.filter(p => p.id !== id));
    logAudit('DELETE_PRODUCT', 'Product', id, target, undefined);
  };

  const createQuotation = (data: {
    customerId: string;
    issueDate: string;
    expiryDate: string;
    items: QuotationItem[];
    discountPercentage: number;
    notes: string;
  }) => {
    const customer = customers.find(c => c.id === data.customerId);
    const subtotal = data.items.reduce((acc, item) => acc + (item.unitPrice * item.quantity), 0);
    const discountAmount = (subtotal * data.discountPercentage) / 100;
    const taxableAmount = subtotal - discountAmount;
    const taxAmount = (taxableAmount * organization.taxRate);
    const total = taxableAmount + taxAmount;

    const quoteNumber = `QT-${new Date().getFullYear()}-${String(quotations.length + 1).padStart(3, '0')}`;

    const newQuote: Quotation = {
      id: `quote-${Date.now()}`,
      organizationId: organization.id,
      quoteNumber,
      customerId: data.customerId,
      customerName: customer?.name || customer?.company || 'Unknown Customer',
      issueDate: data.issueDate,
      expiryDate: data.expiryDate,
      items: data.items,
      subtotal,
      discountPercentage: data.discountPercentage,
      discountAmount,
      taxPercentage: organization.taxRate * 100,
      taxAmount,
      total,
      currency: organization.currency,
      status: 'Pending Approval',
      notes: data.notes,
      createdBy: currentUser?.name || 'System User',
      createdAt: new Date().toISOString()
    };

    setQuotations(prev => [newQuote, ...prev]);

    // Create approval item
    const newApproval: ApprovalRequest = {
      id: `appr-${Date.now()}`,
      organizationId: organization.id,
      type: 'Quotation',
      title: `Approval for ${quoteNumber} (${newQuote.customerName})`,
      description: `Quotation totaling ${newQuote.total.toLocaleString()} ${organization.currency} requires approval.`,
      requestedBy: currentUser?.name || 'System',
      status: 'Pending',
      targetId: newQuote.id,
      createdAt: new Date().toISOString()
    };
    setApprovals(prev => [newApproval, ...prev]);

    logAudit('CREATE_QUOTATION', 'Quotation', newQuote.id, undefined, newQuote);
    return newQuote;
  };

  const updateQuotationStatus = (id: string, status: Quotation['status']) => {
    setQuotations(prev => prev.map(q => {
      if (q.id === id) {
        const updated = { ...q, status };
        logAudit('UPDATE_QUOTATION_STATUS', 'Quotation', id, { status: q.status }, { status });
        return updated;
      }
      return q;
    }));
  };

  const createOrderFromQuotation = (quotationId: string, expectedDeliveryDate: string, internalNotes: string) => {
    const quote = quotations.find(q => q.id === quotationId);
    if (!quote) throw new Error('Quotation not found');

    const orderNumber = `ORD-${new Date().getFullYear()}-${String(orders.length + 1).padStart(3, '0')}`;
    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      organizationId: organization.id,
      orderNumber,
      quotationId: quote.id,
      customerId: quote.customerId,
      customerName: quote.customerName,
      orderDate: new Date().toISOString().split('T')[0],
      expectedDeliveryDate,
      items: quote.items,
      total: quote.total,
      currency: quote.currency,
      status: 'New',
      internalNotes,
      createdAt: new Date().toISOString()
    };

    setOrders(prev => [newOrder, ...prev]);
    updateQuotationStatus(quotationId, 'Accepted');

    // Automatically generate draft invoice
    const invoiceNumber = `INV-${new Date().getFullYear()}-${String(invoices.length + 1).padStart(3, '0')}`;
    const dueDate = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    const newInvoice: Invoice = {
      id: `inv-${Date.now()}`,
      organizationId: organization.id,
      invoiceNumber,
      orderId: newOrder.id,
      customerId: quote.customerId,
      customerName: quote.customerName,
      issueDate: new Date().toISOString().split('T')[0],
      dueDate,
      amount: quote.total,
      paidAmount: 0,
      currency: quote.currency,
      paymentStatus: 'Unpaid',
      notes: `Generated from order ${orderNumber}`,
      createdAt: new Date().toISOString()
    };
    setInvoices(prev => [newInvoice, ...prev]);

    logAudit('CREATE_ORDER', 'Order', newOrder.id, undefined, newOrder);
    return newOrder;
  };

  const updateOrderStatus = (id: string, status: Order['status']) => {
    setOrders(prev => prev.map(o => {
      if (o.id === id) {
        const updated = { ...o, status };
        logAudit('UPDATE_ORDER_STATUS', 'Order', id, { status: o.status }, { status });
        return updated;
      }
      return o;
    }));
  };

  const createInvoice = (orderId: string, dueDate: string, notes: string) => {
    const order = orders.find(o => o.id === orderId);
    if (!order) throw new Error('Order not found');

    const invoiceNumber = `INV-${new Date().getFullYear()}-${String(invoices.length + 1).padStart(3, '0')}`;
    const newInvoice: Invoice = {
      id: `inv-${Date.now()}`,
      organizationId: organization.id,
      invoiceNumber,
      orderId: order.id,
      customerId: order.customerId,
      customerName: order.customerName,
      issueDate: new Date().toISOString().split('T')[0],
      dueDate,
      amount: order.total,
      paidAmount: 0,
      currency: order.currency,
      paymentStatus: 'Unpaid',
      notes,
      createdAt: new Date().toISOString()
    };

    setInvoices(prev => [newInvoice, ...prev]);
    logAudit('CREATE_INVOICE', 'Invoice', newInvoice.id, undefined, newInvoice);
    return newInvoice;
  };

  const updateInvoicePayment = (id: string, paidAmount: number, paymentStatus: Invoice['paymentStatus']) => {
    setInvoices(prev => prev.map(inv => {
      if (inv.id === id) {
        const updated = { ...inv, paidAmount, paymentStatus };
        logAudit('UPDATE_INVOICE_PAYMENT', 'Invoice', id, { paidAmount: inv.paidAmount, paymentStatus: inv.paymentStatus }, { paidAmount, paymentStatus });
        return updated;
      }
      return inv;
    }));
  };

  const resolveApproval = (id: string, status: 'Approved' | 'Rejected') => {
    setApprovals(prev => prev.map(appr => {
      if (appr.id === id) {
        const updated = { 
          ...appr, 
          status, 
          resolvedAt: new Date().toISOString(),
          resolvedBy: currentUser?.name || 'Administrator'
        };
        
        // If it's a quotation approval, update quotation status
        if (appr.type === 'Quotation' && status === 'Approved') {
          updateQuotationStatus(appr.targetId, 'Approved');
        } else if (appr.type === 'Quotation' && status === 'Rejected') {
          updateQuotationStatus(appr.targetId, 'Rejected');
        }

        logAudit('RESOLVE_APPROVAL', 'ApprovalRequest', id, { status: appr.status }, { status });
        return updated;
      }
      return appr;
    }));
  };

  const sendAIMessage = async (text: string, actionCard?: any) => {
    const userMsg: AIMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toISOString()
    };

    setAiMessages(prev => [...prev, userMsg]);

    try {
      // Gather business context summary for Gemini
      const context = {
        organization: organization.name,
        currency: organization.currency,
        totalCustomers: customers.length,
        totalProducts: products.length,
        totalQuotations: quotations.length,
        totalOrders: orders.length,
        totalInvoices: invoices.length,
        outstandingInvoicesAmount: invoices.filter(i => i.paymentStatus !== 'Paid').reduce((sum, i) => sum + (i.amount - i.paidAmount), 0),
        recentCustomers: customers.slice(0, 5).map(c => ({ name: c.name, company: c.company })),
        recentQuotations: quotations.slice(0, 5).map(q => ({ num: q.quoteNumber, customer: q.customerName, total: q.total, status: q.status }))
      };

      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: text, context })
      });

      const data = await res.json();

      const assistantMsg: AIMessage = {
        id: `msg-res-${Date.now()}`,
        sender: 'assistant',
        text: data.success ? data.reply : `Error communicating with AI service: ${data.error}`,
        timestamp: new Date().toISOString(),
        actionCard
      };

      setAiMessages(prev => [...prev, assistantMsg]);
    } catch (err: any) {
      const errorMsg: AIMessage = {
        id: `msg-err-${Date.now()}`,
        sender: 'assistant',
        text: `Network or server error connecting to AI assistant: ${err.message || 'Unknown error'}`,
        timestamp: new Date().toISOString()
      };
      setAiMessages(prev => [...prev, errorMsg]);
    }
  };

  const clearAIChat = () => {
    setAiMessages([
      {
        id: 'ai-init',
        sender: 'assistant',
        text: `Chat cleared. How else can GIRMAIC OMNIBRAIN™ assist your business operations today?`,
        timestamp: new Date().toISOString()
      }
    ]);
  };

  const updateOrganizationSettings = (settings: Partial<Organization>) => {
    setOrganization(prev => {
      const updated = { ...prev, ...settings };
      logAudit('UPDATE_ORGANIZATION', 'Organization', prev.id, prev, updated);
      return updated;
    });
  };

  return (
    <AppContext.Provider value={{
      view, setView,
      organization, setOrganization,
      currentUser, setCurrentUser,
      users, customers, products, quotations, orders, invoices, approvals, auditLogs, aiMessages,
      login, logout,
      addCustomer, updateCustomer, deleteCustomer,
      addProduct, updateProduct, deleteProduct,
      createQuotation, updateQuotationStatus,
      createOrderFromQuotation, updateOrderStatus,
      createInvoice, updateInvoicePayment,
      resolveApproval, sendAIMessage, clearAIChat,
      updateOrganizationSettings
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};
