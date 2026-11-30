import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  Users, FileText, ShoppingCart, Receipt, TrendingUp, 
  Sparkles, CheckCircle2, Clock, AlertCircle, ArrowUpRight, Plus 
} from 'lucide-react';

export const DashboardView: React.FC = () => {
  const { 
    customers, quotations, orders, invoices, auditLogs, organization, setView 
  } = useApp();

  const totalCustomers = customers.length;
  const approvedQuotes = quotations.filter(q => q.status === 'Approved' || q.status === 'Accepted').length;
  const pendingQuotes = quotations.filter(q => q.status === 'Pending Approval' || q.status === 'Draft').length;
  const totalOrders = orders.length;
  const outstandingInvoices = invoices.filter(i => i.paymentStatus !== 'Paid');
  const outstandingAmount = outstandingInvoices.reduce((sum, inv) => sum + (inv.amount - inv.paidAmount), 0);
  const totalRevenue = invoices.reduce((sum, inv) => sum + inv.paidAmount, 0);

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-slate-950 border border-slate-800 rounded-3xl p-8 shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-full opacity-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-amber-400 via-amber-600 to-transparent pointer-events-none"></div>
        <div className="max-w-3xl">
          <div className="inline-flex items-center space-x-2 bg-amber-500/10 text-amber-300 px-3 py-1 rounded-full text-xs font-semibold border border-amber-500/20 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>GIRMAIC OMNIBRAIN™ — Enterprise Intelligence</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-black text-white tracking-tight mb-2">
            Welcome back to {organization.name}
          </h1>
          <p className="text-xs md:text-sm text-slate-400 leading-relaxed mb-6">
            Here is your verified business operations summary. All quotations, invoices, and customer records are synchronized in real time.
          </p>
          <div className="flex flex-wrap gap-3">
            <button 
              onClick={() => setView('quotations')}
              className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs px-5 py-2.5 rounded-xl shadow-md transition-all flex items-center space-x-2"
            >
              <Plus className="w-4 h-4" />
              <span>Create AI Quotation</span>
            </button>
            <button 
              onClick={() => setView('ai_assistant')}
              className="bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs px-5 py-2.5 rounded-xl border border-slate-700 transition-colors flex items-center space-x-2"
            >
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Ask AI Assistant</span>
            </button>
          </div>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-400">Total Customers</span>
            <div className="w-8 h-8 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center border border-amber-500/20">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-white">{totalCustomers}</p>
          <p className="text-[11px] text-emerald-400 mt-2 flex items-center font-medium">
            <TrendingUp className="w-3 h-3 mr-1 inline" /> Active SME accounts
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-400">Quotations</span>
            <div className="w-8 h-8 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center border border-amber-500/20">
              <FileText className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-white">{quotations.length}</p>
          <p className="text-[11px] text-amber-300 mt-2 flex items-center font-medium">
            <CheckCircle2 className="w-3 h-3 mr-1 inline" /> {approvedQuotes} approved, {pendingQuotes} pending
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-400">Recorded Orders</span>
            <div className="w-8 h-8 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center border border-amber-500/20">
              <ShoppingCart className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-white">{totalOrders}</p>
          <p className="text-[11px] text-emerald-400 mt-2 flex items-center font-medium">
            <CheckCircle2 className="w-3 h-3 mr-1 inline" /> Fulfilled & Processing
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-400">Outstanding Invoices</span>
            <div className="w-8 h-8 rounded-xl bg-rose-500/10 text-rose-400 flex items-center justify-center border border-rose-500/20">
              <Receipt className="w-4 h-4" />
            </div>
          </div>
          <p className="text-xl font-black text-white">{outstandingAmount.toLocaleString()} <span className="text-xs text-slate-400 font-normal">{organization.currency}</span></p>
          <p className="text-[11px] text-rose-400 mt-2 flex items-center font-medium">
            <AlertCircle className="w-3 h-3 mr-1 inline" /> {outstandingInvoices.length} unpaid invoices
          </p>
        </div>
      </div>

      {/* Recent Activity & Quick Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Quotations */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-sm font-bold text-white uppercase tracking-wider">Recent Quotations</h2>
            <button 
              onClick={() => setView('quotations')}
              className="text-xs text-amber-400 hover:underline font-semibold flex items-center"
            >
              <span>View All</span>
              <ArrowUpRight className="w-3 h-3 ml-0.5" />
            </button>
          </div>

          <div className="space-y-3">
            {quotations.slice(0, 4).map(quote => (
              <div key={quote.id} className="bg-slate-950/60 border border-slate-800/80 p-4 rounded-2xl flex items-center justify-between">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-bold text-white">{quote.quoteNumber}</span>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                      quote.status === 'Approved' || quote.status === 'Accepted' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                      quote.status === 'Pending Approval' ? 'bg-amber-500/10 text-amber-300 border border-amber-500/20' :
                      'bg-slate-800 text-slate-400'
                    }`}>
                      {quote.status}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">{quote.customerName}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-bold text-amber-400">{quote.total.toLocaleString()} {quote.currency}</p>
                  <p className="text-[10px] text-slate-500 mt-0.5">{quote.issueDate}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Audit Log Stream */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-sm font-bold text-white uppercase tracking-wider">Audit Trail</h2>
            <button 
              onClick={() => setView('approvals')}
              className="text-xs text-amber-400 hover:underline font-semibold flex items-center"
            >
              <span>Center</span>
              <ArrowUpRight className="w-3 h-3 ml-0.5" />
            </button>
          </div>

          <div className="space-y-4">
            {auditLogs.slice(0, 4).map(log => (
              <div key={log.id} className="border-l-2 border-amber-500 pl-3 py-1">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-white">{log.action}</span>
                  <span className="text-[10px] text-slate-500">{new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                </div>
                <p className="text-[11px] text-slate-400 mt-0.5">{log.userName} • {log.recordType}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
