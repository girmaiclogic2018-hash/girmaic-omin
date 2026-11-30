import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Invoice } from '../types';
import { 
  Receipt, Search, DollarSign, Calendar, AlertCircle, 
  CheckCircle2, Plus, X, ArrowRight 
} from 'lucide-react';

export const InvoicesView: React.FC = () => {
  const { invoices, updateInvoicePayment, organization } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [paymentInput, setPaymentInput] = useState<number>(0);

  const filteredInvoices = invoices.filter(i => 
    i.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    i.customerName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleUpdatePayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedInvoice) return;
    
    const newPaid = selectedInvoice.paidAmount + paymentInput;
    let status: Invoice['paymentStatus'] = selectedInvoice.paymentStatus;
    
    if (newPaid >= selectedInvoice.amount) {
      status = 'Paid';
    } else if (newPaid > 0) {
      status = 'Partially Paid';
    }

    updateInvoicePayment(selectedInvoice.id, newPaid, status);
    setSelectedInvoice(null);
    setPaymentInput(0);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-6 rounded-3xl">
        <div>
          <h1 className="text-xl font-black text-white">Invoice Tracking & Remittances</h1>
          <p className="text-xs text-slate-400 mt-1">Track outstanding customer invoices, due dates, and verified payment remittances.</p>
        </div>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-500" />
        <input 
          type="text" 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search invoices by invoice number or customer..."
          className="w-full bg-slate-900 border border-slate-800 rounded-2xl px-4 py-2.5 pl-10 text-xs text-white focus:outline-none focus:border-amber-500"
        />
      </div>

      {/* Invoices Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredInvoices.map(inv => {
          const remaining = inv.amount - inv.paidAmount;
          return (
            <div key={inv.id} className="bg-slate-900 border border-slate-800 rounded-3xl p-6 flex flex-col justify-between hover:border-amber-500/40 transition-all group">
              <div>
                <div className="flex items-start justify-between mb-3">
                  <span className="text-xs font-mono font-bold text-white">{inv.invoiceNumber}</span>
                  <span className={`text-[10px] px-2.5 py-1 rounded-full font-semibold ${
                    inv.paymentStatus === 'Paid' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                    inv.paymentStatus === 'Partially Paid' ? 'bg-amber-500/10 text-amber-300 border border-amber-500/20' :
                    'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                  }`}>
                    {inv.paymentStatus}
                  </span>
                </div>

                <h3 className="text-sm font-bold text-slate-200 mb-1">{inv.customerName}</h3>
                <p className="text-[11px] text-slate-400 mb-4">Issued: {inv.issueDate} • Due: {inv.dueDate}</p>

                <div className="space-y-1.5 mb-6 bg-slate-950/50 p-3 rounded-2xl border border-slate-800/80 text-xs text-slate-300">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Total Amount:</span>
                    <span className="font-bold text-white">{inv.amount.toLocaleString()} {inv.currency}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Paid Amount:</span>
                    <span className="font-bold text-emerald-400">{inv.paidAmount.toLocaleString()} {inv.currency}</span>
                  </div>
                  <div className="flex justify-between pt-1 border-t border-slate-800">
                    <span className="text-slate-400">Remaining Balance:</span>
                    <span className="font-bold text-rose-400">{remaining.toLocaleString()} {inv.currency}</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                <div>
                  <p className="text-[10px] text-slate-500 uppercase font-semibold">Notes</p>
                  <p className="text-xs text-slate-300 truncate max-w-[180px]">{inv.notes}</p>
                </div>
                {inv.paymentStatus !== 'Paid' && (
                  <button 
                    onClick={() => { setSelectedInvoice(inv); setPaymentInput(remaining); }}
                    className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs px-4 py-2 rounded-xl shadow transition-all"
                  >
                    Record Payment
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Record Payment Modal */}
      {selectedInvoice && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-md rounded-3xl p-8 shadow-2xl relative">
            <button 
              onClick={() => setSelectedInvoice(null)}
              className="absolute top-6 right-6 text-slate-400 hover:text-white p-2 rounded-full hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <h2 className="text-lg font-bold text-white mb-2">Record Payment Remittance</h2>
            <p className="text-xs text-slate-400 mb-6">Invoice: {selectedInvoice.invoiceNumber} ({selectedInvoice.customerName})</p>

            <form onSubmit={handleUpdatePayment} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Payment Amount ({selectedInvoice.currency})</label>
                <input 
                  type="number" 
                  min={1}
                  max={selectedInvoice.amount - selectedInvoice.paidAmount}
                  value={paymentInput}
                  onChange={(e) => setPaymentInput(Number(e.target.value))}
                  required
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500 font-bold text-amber-400"
                />
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <button 
                  type="button"
                  onClick={() => setSelectedInvoice(null)}
                  className="px-5 py-2.5 rounded-xl text-xs font-semibold text-slate-400 hover:text-white transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs px-6 py-2.5 rounded-xl shadow-md transition-all"
                >
                  Verify & Record Payment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
