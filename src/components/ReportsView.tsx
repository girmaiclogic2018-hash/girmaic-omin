import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  BarChart3, TrendingUp, DollarSign, FileText, ShoppingCart, 
  Receipt, Download, CheckCircle2 
} from 'lucide-react';

export const ReportsView: React.FC = () => {
  const { customers, quotations, orders, invoices, organization } = useApp();

  const totalCollected = invoices.reduce((sum, i) => sum + i.paidAmount, 0);
  const totalInvoiced = invoices.reduce((sum, i) => sum + i.amount, 0);
  const outstanding = totalInvoiced - totalCollected;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-6 rounded-3xl">
        <div>
          <h1 className="text-xl font-black text-white">Business Performance Reports</h1>
          <p className="text-xs text-slate-400 mt-1">Reconciled daily, weekly, and monthly activity summaries.</p>
        </div>
        <button 
          onClick={() => window.print()}
          className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs px-5 py-3 rounded-xl shadow-lg shadow-amber-500/20 transition-all flex items-center justify-center space-x-2"
        >
          <Download className="w-4 h-4" />
          <span>Export Reconciled Report</span>
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl">
          <p className="text-xs font-semibold text-slate-400 mb-2">Total Verified Revenue (Collected)</p>
          <p className="text-3xl font-black text-emerald-400">{totalCollected.toLocaleString()} <span className="text-xs font-normal text-slate-400">{organization.currency}</span></p>
          <p className="text-[11px] text-slate-500 mt-2">Reconciled from verified remittances</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl">
          <p className="text-xs font-semibold text-slate-400 mb-2">Total Invoiced Amount</p>
          <p className="text-3xl font-black text-white">{totalInvoiced.toLocaleString()} <span className="text-xs font-normal text-slate-400">{organization.currency}</span></p>
          <p className="text-[11px] text-slate-500 mt-2">Across all active enterprise invoices</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl">
          <p className="text-xs font-semibold text-slate-400 mb-2">Outstanding Balance</p>
          <p className="text-3xl font-black text-amber-400">{outstanding.toLocaleString()} <span className="text-xs font-normal text-slate-400">{organization.currency}</span></p>
          <p className="text-[11px] text-slate-500 mt-2">Pending customer payment collection</p>
        </div>
      </div>

      {/* Detailed Activity Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6">
          <h2 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Operations Metrics</h2>
          <div className="space-y-3">
            <div className="flex justify-between items-center bg-slate-950 p-4 rounded-2xl border border-slate-800 text-xs">
              <span className="text-slate-400">Total Registered Customers</span>
              <span className="font-bold text-white">{customers.length}</span>
            </div>
            <div className="flex justify-between items-center bg-slate-950 p-4 rounded-2xl border border-slate-800 text-xs">
              <span className="text-slate-400">Total Quotations Issued</span>
              <span className="font-bold text-white">{quotations.length}</span>
            </div>
            <div className="flex justify-between items-center bg-slate-950 p-4 rounded-2xl border border-slate-800 text-xs">
              <span className="text-slate-400">Total Orders Fulfilled / Processing</span>
              <span className="font-bold text-white">{orders.length}</span>
            </div>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6">
          <h2 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Tax & Currency Configuration</h2>
          <div className="space-y-3">
            <div className="flex justify-between items-center bg-slate-950 p-4 rounded-2xl border border-slate-800 text-xs">
              <span className="text-slate-400">Primary Currency</span>
              <span className="font-bold text-amber-400">{organization.currency}</span>
            </div>
            <div className="flex justify-between items-center bg-slate-950 p-4 rounded-2xl border border-slate-800 text-xs">
              <span className="text-slate-400">Configured VAT Rate</span>
              <span className="font-bold text-white">{organization.taxRate * 100}%</span>
            </div>
            <div className="flex justify-between items-center bg-slate-950 p-4 rounded-2xl border border-slate-800 text-xs">
              <span className="text-slate-400">Country / Region</span>
              <span className="font-bold text-white">{organization.country}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
