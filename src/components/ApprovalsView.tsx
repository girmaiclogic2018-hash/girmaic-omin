import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  CheckSquare, Shield, CheckCircle2, XCircle, Clock, 
  History, ArrowRight, User 
} from 'lucide-react';

export const ApprovalsView: React.FC = () => {
  const { approvals, resolveApproval, auditLogs } = useApp();
  const [activeTab, setActiveTab] = useState<'approvals' | 'audit'>('approvals');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-6 rounded-3xl">
        <div>
          <h1 className="text-xl font-black text-white">Approval & Audit Center</h1>
          <p className="text-xs text-slate-400 mt-1">Review consequential actions, quotation discounts, and maintain immutable audit logs.</p>
        </div>
        <div className="flex bg-slate-950 p-1 rounded-2xl border border-slate-800">
          <button 
            onClick={() => setActiveTab('approvals')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${activeTab === 'approvals' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-white'}`}
          >
            Approvals ({approvals.filter(a => a.status === 'Pending').length})
          </button>
          <button 
            onClick={() => setActiveTab('audit')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${activeTab === 'audit' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-white'}`}
          >
            Audit Logs ({auditLogs.length})
          </button>
        </div>
      </div>

      {activeTab === 'approvals' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {approvals.map(appr => (
            <div key={appr.id} className="bg-slate-900 border border-slate-800 rounded-3xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between mb-3">
                  <span className="text-[10px] font-semibold bg-amber-500/10 text-amber-300 px-2.5 py-1 rounded-full border border-amber-500/20">
                    {appr.type}
                  </span>
                  <span className={`text-[10px] px-2.5 py-1 rounded-full font-semibold ${
                    appr.status === 'Approved' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                    appr.status === 'Rejected' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' :
                    'bg-amber-500/10 text-amber-300 border border-amber-500/20'
                  }`}>
                    {appr.status}
                  </span>
                </div>

                <h3 className="text-sm font-bold text-white mb-2">{appr.title}</h3>
                <p className="text-xs text-slate-400 mb-6 leading-relaxed">{appr.description}</p>

                <div className="space-y-1.5 text-xs text-slate-400 mb-6 bg-slate-950/50 p-3 rounded-2xl border border-slate-800">
                  <p className="flex items-center space-x-2">
                    <User className="w-3.5 h-3.5 text-amber-400" />
                    <span>Requested by: <strong className="text-white">{appr.requestedBy}</strong></span>
                  </p>
                  <p className="flex items-center space-x-2">
                    <Clock className="w-3.5 h-3.5 text-slate-500" />
                    <span>Time: {new Date(appr.createdAt).toLocaleString()}</span>
                  </p>
                </div>
              </div>

              {appr.status === 'Pending' ? (
                <div className="flex space-x-3 pt-4 border-t border-slate-800">
                  <button 
                    onClick={() => resolveApproval(appr.id, 'Rejected')}
                    className="flex-1 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 font-bold text-xs py-2.5 rounded-xl border border-rose-500/20 transition-colors flex items-center justify-center space-x-1.5"
                  >
                    <XCircle className="w-4 h-4" />
                    <span>Reject</span>
                  </button>
                  <button 
                    onClick={() => resolveApproval(appr.id, 'Approved')}
                    className="flex-1 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs py-2.5 rounded-xl shadow transition-all flex items-center justify-center space-x-1.5"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Approve</span>
                  </button>
                </div>
              ) : (
                <div className="pt-4 border-t border-slate-800 text-[11px] text-slate-400 flex items-center justify-between">
                  <span>Resolved by {appr.resolvedBy}</span>
                  <span className="text-emerald-400 font-semibold">{appr.status}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-sm">
          <div className="space-y-4">
            {auditLogs.map(log => (
              <div key={log.id} className="bg-slate-950 border border-slate-800 p-4 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20 flex items-center justify-center shrink-0 mt-0.5">
                    <History className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-bold text-white">{log.action}</span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 text-amber-300 border border-slate-800">
                        {log.recordType}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-1">Operator: <strong className="text-slate-200">{log.userName}</strong></p>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-[11px] font-mono text-slate-400">{new Date(log.timestamp).toLocaleString()}</p>
                  <p className="text-[10px] text-emerald-400 font-medium mt-0.5">Immutable record</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
