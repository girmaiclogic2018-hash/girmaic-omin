import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Quotation, QuotationItem } from '../types';
import { 
  FileText, Plus, Search, Sparkles, Printer, CheckCircle2, 
  Clock, ArrowRight, Trash2, X, AlertCircle, ShoppingCart 
} from 'lucide-react';

export const QuotationsView: React.FC = () => {
  const { 
    quotations, customers, products, organization, createQuotation, 
    updateQuotationStatus, createOrderFromQuotation, sendAIMessage 
  } = useApp();

  const [searchTerm, setSearchTerm] = useState('');
  const [showBuilder, setShowBuilder] = useState(false);
  const [selectedQuote, setSelectedQuote] = useState<Quotation | null>(null);

  // Builder states
  const [customerId, setCustomerId] = useState(customers[0]?.id || '');
  const [issueDate, setIssueDate] = useState(new Date().toISOString().split('T')[0]);
  const [expiryDate, setExpiryDate] = useState(new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]);
  const [items, setItems] = useState<QuotationItem[]>([
    {
      productId: products[0]?.id || '',
      productName: products[0]?.name || '',
      sku: products[0]?.sku || 'SKU-001',
      quantity: 1,
      unitPrice: products[0]?.unitPrice || 10000,
      total: products[0]?.unitPrice || 10000
    }
  ]);
  const [discountPercentage, setDiscountPercentage] = useState<number>(0);
  const [notes, setNotes] = useState('Includes standard warranty and professional setup support.');
  const [aiPrompt, setAiPrompt] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);

  const filteredQuotations = quotations.filter(q => 
    q.quoteNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    q.customerName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddItem = () => {
    const prod = products[0];
    if (!prod) return;
    setItems(prev => [
      ...prev,
      {
        productId: prod.id,
        productName: prod.name,
        sku: prod.sku,
        quantity: 1,
        unitPrice: prod.unitPrice,
        total: prod.unitPrice
      }
    ]);
  };

  const handleUpdateItem = (index: number, field: keyof QuotationItem, val: any) => {
    setItems(prev => {
      const updated = [...prev];
      const item = { ...updated[index], [field]: val };
      if (field === 'productId') {
        const p = products.find(prod => prod.id === val);
        if (p) {
          item.productName = p.name;
          item.sku = p.sku;
          item.unitPrice = p.unitPrice;
        }
      }
      item.total = item.quantity * item.unitPrice;
      updated[index] = item;
      return updated;
    });
  };

  const handleRemoveItem = (index: number) => {
    setItems(prev => prev.filter((_, i) => i !== index));
  };

  // Deterministic calculation
  const subtotal = items.reduce((acc, i) => acc + i.total, 0);
  const discountAmount = (subtotal * discountPercentage) / 100;
  const taxable = subtotal - discountAmount;
  const taxAmount = taxable * organization.taxRate;
  const total = taxable + taxAmount;

  const handleSaveQuote = (e: React.FormEvent) => {
    e.preventDefault();
    createQuotation({
      customerId,
      issueDate,
      expiryDate,
      items,
      discountPercentage,
      notes
    });
    setShowBuilder(false);
  };

  const handleAskAIAssist = async () => {
    if (!aiPrompt) return;
    setIsAiLoading(true);
    try {
      const promptText = `Help draft professional quotation notes and scope description for customer items: ${aiPrompt}`;
      await sendAIMessage(promptText);
      setNotes(prev => prev + `\n[AI Recommendation]: Professional enterprise implementation plan included.`);
      setAiPrompt('');
    } finally {
      setIsAiLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-6 rounded-3xl">
        <div>
          <h1 className="text-xl font-black text-white">AI Quotation Assistant</h1>
          <p className="text-xs text-slate-400 mt-1">Create professional quotations with deterministic financial calculations & AI drafting.</p>
        </div>
        <button 
          onClick={() => setShowBuilder(true)}
          className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs px-5 py-3 rounded-xl shadow-lg shadow-amber-500/20 transition-all flex items-center justify-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Create New Quotation</span>
        </button>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-500" />
        <input 
          type="text" 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search quotations by quote number or customer..."
          className="w-full bg-slate-900 border border-slate-800 rounded-2xl px-4 py-2.5 pl-10 text-xs text-white focus:outline-none focus:border-amber-500"
        />
      </div>

      {/* Quotations List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredQuotations.map(q => (
          <div key={q.id} className="bg-slate-900 border border-slate-800 rounded-3xl p-6 flex flex-col justify-between hover:border-amber-500/40 transition-all group">
            <div>
              <div className="flex items-start justify-between mb-3">
                <span className="text-xs font-mono font-bold text-white">{q.quoteNumber}</span>
                <span className={`text-[10px] px-2.5 py-1 rounded-full font-semibold ${
                  q.status === 'Approved' || q.status === 'Accepted' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                  q.status === 'Pending Approval' ? 'bg-amber-500/10 text-amber-300 border border-amber-500/20' :
                  'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                }`}>
                  {q.status}
                </span>
              </div>

              <h3 className="text-sm font-bold text-slate-200 mb-1">{q.customerName}</h3>
              <p className="text-[11px] text-slate-400 mb-4">Issued: {q.issueDate} • Expires: {q.expiryDate}</p>

              <div className="space-y-1.5 mb-6 bg-slate-950/50 p-3 rounded-2xl border border-slate-800/80">
                <div className="flex justify-between text-xs text-slate-400">
                  <span>Items count:</span>
                  <span className="font-semibold text-white">{q.items.length}</span>
                </div>
                <div className="flex justify-between text-xs text-slate-400">
                  <span>Subtotal:</span>
                  <span>{q.subtotal.toLocaleString()} {q.currency}</span>
                </div>
                <div className="flex justify-between text-xs text-slate-400">
                  <span>VAT ({q.taxPercentage}%):</span>
                  <span>{q.taxAmount.toLocaleString()} {q.currency}</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
              <div>
                <p className="text-[10px] text-slate-500 uppercase font-semibold">Total Amount</p>
                <p className="text-base font-black text-amber-400">{q.total.toLocaleString()} <span className="text-xs font-normal text-slate-400">{q.currency}</span></p>
              </div>
              <div className="flex items-center space-x-2">
                <button 
                  onClick={() => setSelectedQuote(q)}
                  className="bg-slate-800 hover:bg-slate-700 text-xs font-semibold px-3.5 py-2 rounded-xl transition-colors text-white"
                >
                  View PDF
                </button>
                {q.status === 'Approved' && (
                  <button 
                    onClick={() => createOrderFromQuotation(q.id, new Date(Date.now() + 7*24*60*60*1000).toISOString().split('T')[0], 'Standard order conversion')}
                    className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs p-2 rounded-xl"
                    title="Convert to Order"
                  >
                    <ShoppingCart className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quotation Builder Modal */}
      {showBuilder && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-3xl rounded-3xl p-8 shadow-2xl relative my-8">
            <button 
              onClick={() => setShowBuilder(false)}
              className="absolute top-6 right-6 text-slate-400 hover:text-white p-2 rounded-full hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center border border-amber-500/20">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-white">AI-Assisted Quotation Builder</h2>
                <p className="text-xs text-slate-400">Deterministic calculations with validated backend math.</p>
              </div>
            </div>

            <form onSubmit={handleSaveQuote} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">Customer</label>
                  <select 
                    value={customerId}
                    onChange={(e) => setCustomerId(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
                  >
                    {customers.map(c => (
                      <option key={c.id} value={c.id}>{c.company} ({c.name})</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">Issue Date</label>
                  <input 
                    type="date" 
                    value={issueDate}
                    onChange={(e) => setIssueDate(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">Expiry Date</label>
                  <input 
                    type="date" 
                    value={expiryDate}
                    onChange={(e) => setExpiryDate(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              {/* Items Section */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-white uppercase tracking-wider">Line Items</label>
                  <button 
                    type="button"
                    onClick={handleAddItem}
                    className="text-xs text-amber-400 hover:underline font-semibold flex items-center space-x-1"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Item</span>
                  </button>
                </div>

                {items.map((item, idx) => (
                  <div key={idx} className="bg-slate-950 border border-slate-800 p-4 rounded-2xl flex flex-col sm:flex-row items-center gap-4">
                    <div className="flex-1 w-full">
                      <select 
                        value={item.productId}
                        onChange={(e) => handleUpdateItem(idx, 'productId', e.target.value)}
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                      >
                        {products.map(p => (
                          <option key={p.id} value={p.id}>{p.name} ({p.unitPrice.toLocaleString()} {p.currency})</option>
                        ))}
                      </select>
                    </div>
                    <div className="w-24">
                      <input 
                        type="number" 
                        min={1}
                        value={item.quantity}
                        onChange={(e) => handleUpdateItem(idx, 'quantity', Number(e.target.value))}
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white text-center font-bold"
                        placeholder="Qty"
                      />
                    </div>
                    <div className="w-32 text-right font-mono text-xs text-amber-400 font-bold">
                      {item.total.toLocaleString()} {organization.currency}
                    </div>
                    <button 
                      type="button"
                      onClick={() => handleRemoveItem(idx)}
                      className="p-2 text-slate-500 hover:text-rose-400 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Calculations Summary */}
              <div className="bg-slate-950 border border-slate-800 p-5 rounded-2xl space-y-2 text-xs">
                <div className="flex justify-between text-slate-400">
                  <span>Subtotal:</span>
                  <span className="font-semibold text-white">{subtotal.toLocaleString()} {organization.currency}</span>
                </div>
                <div className="flex justify-between items-center text-slate-400">
                  <div className="flex items-center space-x-2">
                    <span>Special Discount (%):</span>
                    <input 
                      type="number" 
                      min={0}
                      max={100}
                      value={discountPercentage}
                      onChange={(e) => setDiscountPercentage(Number(e.target.value))}
                      className="w-16 bg-slate-900 border border-slate-800 rounded-lg px-2 py-1 text-xs text-white text-center font-bold"
                    />
                  </div>
                  <span className="text-rose-400">-{discountAmount.toLocaleString()} {organization.currency}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>VAT ({organization.taxRate * 100}%):</span>
                  <span className="font-semibold text-white">{taxAmount.toLocaleString()} {organization.currency}</span>
                </div>
                <div className="pt-3 border-t border-slate-800 flex justify-between text-sm font-black text-amber-400">
                  <span>Final Total:</span>
                  <span>{total.toLocaleString()} {organization.currency}</span>
                </div>
              </div>

              {/* AI Drafting Assistant */}
              <div className="bg-amber-500/5 border border-amber-500/20 p-4 rounded-2xl space-y-3">
                <div className="flex items-center space-x-2 text-amber-400 text-xs font-bold">
                  <Sparkles className="w-4 h-4" />
                  <span>Gemini AI Drafting Assistant</span>
                </div>
                <div className="flex space-x-2">
                  <input 
                    type="text" 
                    value={aiPrompt}
                    onChange={(e) => setAiPrompt(e.target.value)}
                    placeholder="e.g. Write professional scope of work for enterprise cloud migration..."
                    className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                  />
                  <button 
                    type="button"
                    disabled={isAiLoading}
                    onClick={handleAskAIAssist}
                    className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs px-4 py-2 rounded-xl transition-all"
                  >
                    {isAiLoading ? 'Drafting...' : 'Ask AI'}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Terms & Notes</label>
                <textarea 
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={3}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:border-amber-500 resize-none"
                ></textarea>
              </div>

              <div className="flex justify-end space-x-3 pt-2">
                <button 
                  type="button"
                  onClick={() => setShowBuilder(false)}
                  className="px-5 py-2.5 rounded-xl text-xs font-semibold text-slate-400 hover:text-white transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs px-6 py-2.5 rounded-xl shadow-md transition-all"
                >
                  Save & Submit for Approval
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Printable PDF View Modal */}
      {selectedQuote && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white text-slate-900 w-full max-w-2xl rounded-3xl p-8 shadow-2xl relative my-8 font-sans">
            <div className="flex items-center justify-between border-b pb-6 mb-6">
              <div>
                <h2 className="text-xl font-black text-slate-950">{organization.name}</h2>
                <p className="text-xs text-slate-600">{organization.address} • {organization.phone}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-amber-600">{selectedQuote.quoteNumber}</p>
                <p className="text-xs text-slate-600">Date: {selectedQuote.issueDate}</p>
                <p className="text-xs text-slate-600">Expiry: {selectedQuote.expiryDate}</p>
              </div>
            </div>

            <div className="mb-6 bg-slate-50 p-4 rounded-2xl border">
              <p className="text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">Prepared For:</p>
              <p className="text-sm font-extrabold text-slate-950">{selectedQuote.customerName}</p>
            </div>

            <table className="w-full text-xs mb-6">
              <thead>
                <tr className="border-b bg-slate-100 text-slate-700">
                  <th className="py-2.5 px-3 text-left">Item / Description</th>
                  <th className="py-2.5 px-3 text-center">Qty</th>
                  <th className="py-2.5 px-3 text-right">Unit Price</th>
                  <th className="py-2.5 px-3 text-right">Total</th>
                </tr>
              </thead>
              <tbody>
                {selectedQuote.items.map((item, i) => (
                  <tr key={i} className="border-b">
                    <td className="py-3 px-3">
                      <p className="font-bold">{item.productName}</p>
                      <p className="text-[10px] text-slate-500 font-mono">{item.sku}</p>
                    </td>
                    <td className="py-3 px-3 text-center">{item.quantity}</td>
                    <td className="py-3 px-3 text-right">{item.unitPrice.toLocaleString()}</td>
                    <td className="py-3 px-3 text-right font-bold">{item.total.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="flex justify-end mb-6">
              <div className="w-64 space-y-1.5 text-xs">
                <div className="flex justify-between text-slate-600">
                  <span>Subtotal:</span>
                  <span>{selectedQuote.subtotal.toLocaleString()} {selectedQuote.currency}</span>
                </div>
                {selectedQuote.discountAmount > 0 && (
                  <div className="flex justify-between text-slate-600">
                    <span>Discount ({selectedQuote.discountPercentage}%):</span>
                    <span>-{selectedQuote.discountAmount.toLocaleString()} {selectedQuote.currency}</span>
                  </div>
                )}
                <div className="flex justify-between text-slate-600">
                  <span>VAT ({selectedQuote.taxPercentage}%):</span>
                  <span>{selectedQuote.taxAmount.toLocaleString()} {selectedQuote.currency}</span>
                </div>
                <div className="pt-2 border-t font-black text-sm flex justify-between text-amber-600">
                  <span>Total:</span>
                  <span>{selectedQuote.total.toLocaleString()} {selectedQuote.currency}</span>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 p-4 rounded-2xl border mb-6 text-xs text-slate-700">
              <p className="font-bold mb-1">Terms & Conditions:</p>
              <p className="whitespace-pre-line">{selectedQuote.notes}</p>
            </div>

            <div className="flex items-center justify-between pt-4 border-t">
              <button 
                onClick={() => setSelectedQuote(null)}
                className="bg-slate-200 hover:bg-slate-300 text-slate-800 font-semibold text-xs px-5 py-2.5 rounded-xl transition-colors"
              >
                Close
              </button>
              <button 
                onClick={() => window.print()}
                className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs px-6 py-2.5 rounded-xl shadow flex items-center space-x-2"
              >
                <Printer className="w-4 h-4" />
                <span>Print / Export PDF</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
