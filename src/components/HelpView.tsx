import React from 'react';
import { HelpCircle, Sparkles, BookOpen, ShieldCheck, Mail } from 'lucide-react';

export const HelpView: React.FC = () => {
  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl shadow-xl">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center border border-amber-500/20">
            <HelpCircle className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">Help & Support Center</h1>
            <p className="text-xs text-slate-400">Documentation and assistance for GIRMAIC OMNIBRAIN™.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-slate-950 border border-slate-800 p-6 rounded-2xl">
            <h3 className="text-sm font-bold text-white mb-2 flex items-center">
              <BookOpen className="w-4 h-4 text-amber-400 mr-2" />
              <span>Quick Start Guide</span>
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed mb-4">
              Learn how to manage customers, build AI-assisted quotations with deterministic math, convert orders, and track invoices.
            </p>
            <span className="text-xs text-amber-400 font-semibold">Documentation v1.0</span>
          </div>

          <div className="bg-slate-950 border border-slate-800 p-6 rounded-2xl">
            <h3 className="text-sm font-bold text-white mb-2 flex items-center">
              <ShieldCheck className="w-4 h-4 text-amber-400 mr-2" />
              <span>Security & RBAC</span>
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed mb-4">
              Multi-tenant data isolation and role-based permissions ensure that Owners, Administrators, Managers, and Sales employees access only authorized records.
            </p>
            <span className="text-xs text-emerald-400 font-semibold">Enterprise Secure Mode</span>
          </div>
        </div>
      </div>
    </div>
  );
};
