import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  Sparkles, ShieldCheck, Cpu, Globe2, ArrowRight, CheckCircle2, 
  Building, Users, FileText, BarChart3, Lock 
} from 'lucide-react';

interface LandingPageProps {
  onOpenAuth: (isRegister?: boolean) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onOpenAuth }) => {
  const { login } = useApp();

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans selection:bg-amber-500 selection:text-slate-950">
      {/* Header */}
      <header className="border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50 px-6 py-4 flex items-center justify-between max-w-7xl mx-auto">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-amber-300 flex items-center justify-center shadow-lg shadow-amber-500/20">
            <Sparkles className="w-5 h-5 text-slate-950" />
          </div>
          <div>
            <h1 className="font-extrabold text-lg tracking-tight bg-gradient-to-r from-white via-slate-100 to-amber-200 bg-clip-text text-transparent">
              GIRMAIC OMNIBRAIN™
            </h1>
            <p className="text-[10px] text-amber-400 font-semibold tracking-wider uppercase">
              AI Business Operations Assistant
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <button 
            onClick={() => onOpenAuth(false)}
            className="text-xs font-semibold text-slate-300 hover:text-white px-4 py-2 transition-colors"
          >
            Sign In
          </button>
          <button 
            onClick={() => onOpenAuth(true)}
            className="bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 font-bold text-xs px-5 py-2.5 rounded-xl shadow-lg shadow-amber-500/20 transition-all flex items-center space-x-2"
          >
            <span>Get Started Free</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-28 px-6 max-w-7xl mx-auto text-center">
        <div className="absolute inset-0 -z-10 flex items-center justify-center opacity-20 pointer-events-none">
          <div className="w-[600px] h-[600px] rounded-full bg-amber-500/30 blur-[140px]"></div>
        </div>

        <div className="inline-flex items-center space-x-2 bg-amber-500/10 border border-amber-500/30 px-4 py-1.5 rounded-full text-xs font-semibold text-amber-300 mb-8 shadow-inner">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>Building Intelligence. Empowering Humanity. Transforming the World.</span>
        </div>

        <h1 className="text-4xl md:text-6xl font-black tracking-tight max-w-4xl mx-auto leading-tight mb-6">
          The Intelligent Operating System for <span className="bg-gradient-to-r from-amber-400 to-amber-200 bg-clip-text text-transparent">Modern African & Global SMEs</span>
        </h1>

        <p className="text-base md:text-lg text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          Empower your business with secure AI-assisted customer management, deterministic quotations, order tracking, invoice management, and real-time operational insights.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4 mb-16">
          <button 
            onClick={() => onOpenAuth(true)}
            className="w-full sm:w-auto bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 font-bold text-sm px-8 py-4 rounded-2xl shadow-xl shadow-amber-500/25 transition-all flex items-center justify-center space-x-2"
          >
            <span>Launch Your Workspace</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button 
            onClick={() => login('girma@addistechsolutions.et')}
            className="w-full sm:w-auto bg-slate-900 hover:bg-slate-800 border border-slate-700 font-semibold text-sm px-8 py-4 rounded-2xl transition-colors flex items-center justify-center space-x-2 text-slate-200"
          >
            <Building className="w-4 h-4 text-amber-400" />
            <span>Explore Live Demo Workspace</span>
          </button>
        </div>

        {/* Hero Preview Card */}
        <div className="relative mx-auto max-w-5xl rounded-3xl border border-slate-800 bg-slate-900/80 p-4 shadow-2xl backdrop-blur-xl">
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-500 text-slate-950 font-bold text-[10px] px-3 py-0.5 rounded-full uppercase tracking-wider">
            Live Enterprise Dashboard Preview
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4 text-left">
            <div className="bg-slate-950/80 border border-slate-800 p-4 rounded-2xl">
              <p className="text-xs text-slate-400 mb-1">Total Customers</p>
              <p className="text-2xl font-bold text-white">4 Active SMEs</p>
              <p className="text-[10px] text-emerald-400 mt-2 font-medium">+100% verified records</p>
            </div>
            <div className="bg-slate-950/80 border border-slate-800 p-4 rounded-2xl">
              <p className="text-xs text-slate-400 mb-1">Active Quotations</p>
              <p className="text-2xl font-bold text-amber-400">270,393.75 ETB</p>
              <p className="text-[10px] text-amber-300 mt-2 font-medium">Deterministic calculation</p>
            </div>
            <div className="bg-slate-950/80 border border-slate-800 p-4 rounded-2xl">
              <p className="text-xs text-slate-400 mb-1">Outstanding Invoices</p>
              <p className="text-2xl font-bold text-white">170,393.75 ETB</p>
              <p className="text-[10px] text-amber-400 mt-2 font-medium">1 Remittance pending</p>
            </div>
            <div className="bg-slate-950/80 border border-slate-800 p-4 rounded-2xl">
              <p className="text-xs text-slate-400 mb-1">AI Omnibrain™ Status</p>
              <p className="text-2xl font-bold text-emerald-400">Secure & Online</p>
              <p className="text-[10px] text-emerald-400 mt-2 font-medium">Gemini 2.5 Flash Proxy</p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Modules Grid */}
      <section className="py-24 px-6 max-w-7xl mx-auto border-t border-slate-900">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold tracking-tight mb-4">Complete Enterprise Operations Suite</h2>
          <p className="text-slate-400 text-sm">Designed specifically for ambitious growing enterprises with multi-currency support, strict RBAC authorization, and deterministic financial calculations.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-slate-900/60 border border-slate-800 p-8 rounded-3xl hover:border-amber-500/50 transition-colors group">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-400 flex items-center justify-center mb-6 border border-amber-500/20 group-hover:scale-110 transition-transform">
              <FileText className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold mb-2 text-white">AI Quotation Assistant</h3>
            <p className="text-slate-400 text-xs leading-relaxed mb-4">
              Draft professional quotations with AI assistance while ensuring all totals, taxes, and discounts are computed by validated backend logic.
            </p>
            <ul className="text-xs text-slate-300 space-y-2">
              <li className="flex items-center space-x-2"><CheckCircle2 className="w-3.5 h-3.5 text-amber-400" /><span>Deterministic tax & discount math</span></li>
              <li className="flex items-center space-x-2"><CheckCircle2 className="w-3.5 h-3.5 text-amber-400" /><span>PDF / Print export formatting</span></li>
            </ul>
          </div>

          <div className="bg-slate-900/60 border border-slate-800 p-8 rounded-3xl hover:border-amber-500/50 transition-colors group">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-400 flex items-center justify-center mb-6 border border-amber-500/20 group-hover:scale-110 transition-transform">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold mb-2 text-white">Multi-Tenant CRM & RBAC</h3>
            <p className="text-slate-400 text-xs leading-relaxed mb-4">
              Securely manage customer records, interaction histories, and role-based permissions for Owners, Administrators, Managers, Sales, and Finance.
            </p>
            <ul className="text-xs text-slate-300 space-y-2">
              <li className="flex items-center space-x-2"><CheckCircle2 className="w-3.5 h-3.5 text-amber-400" /><span>Strict organization data isolation</span></li>
              <li className="flex items-center space-x-2"><CheckCircle2 className="w-3.5 h-3.5 text-amber-400" /><span>Centralized approval workflows</span></li>
            </ul>
          </div>

          <div className="bg-slate-900/60 border border-slate-800 p-8 rounded-3xl hover:border-amber-500/50 transition-colors group">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-400 flex items-center justify-center mb-6 border border-amber-500/20 group-hover:scale-110 transition-transform">
              <BarChart3 className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold mb-2 text-white">Invoices & Business Reports</h3>
            <p className="text-slate-400 text-xs leading-relaxed mb-4">
              Track outstanding invoices, record payments, and generate fully reconciled daily, weekly, and monthly business reports with immutable audit logs.
            </p>
            <ul className="text-xs text-slate-300 space-y-2">
              <li className="flex items-center space-x-2"><CheckCircle2 className="w-3.5 h-3.5 text-amber-400" /><span>Real-time revenue reconciliation</span></li>
              <li className="flex items-center space-x-2"><CheckCircle2 className="w-3.5 h-3.5 text-amber-400" /><span>Complete immutable audit trail</span></li>
            </ul>
          </div>
        </div>
      </section>

      {/* Pricing Hypothesis Section */}
      <section className="py-24 px-6 max-w-7xl mx-auto border-t border-slate-900">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold tracking-tight mb-4">Transparent Pricing Tiers</h2>
          <p className="text-slate-400 text-sm">Choose the tier that matches your enterprise growth stage. Scalable from solo entrepreneurs to multi-branch corporations.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-3xl flex flex-col justify-between">
            <div>
              <p className="text-sm font-bold text-slate-300 mb-1">Starter</p>
              <div className="flex items-baseline space-x-1 mb-4">
                <span className="text-3xl font-black text-white">$19</span>
                <span className="text-xs text-slate-400">/ month</span>
              </div>
              <p className="text-xs text-slate-400 mb-6">Essential tools for small sole proprietorships starting digital operations.</p>
              <ul className="space-y-2.5 text-xs text-slate-300 mb-6">
                <li className="flex items-center space-x-2"><CheckCircle2 className="w-3.5 h-3.5 text-amber-400" /><span>Up to 100 Customers</span></li>
                <li className="flex items-center space-x-2"><CheckCircle2 className="w-3.5 h-3.5 text-amber-400" /><span>Basic Quotations & Invoices</span></li>
                <li className="flex items-center space-x-2"><CheckCircle2 className="w-3.5 h-3.5 text-amber-400" /><span>Standard AI Assistant</span></li>
              </ul>
            </div>
            <button 
              onClick={() => onOpenAuth(true)}
              className="w-full bg-slate-800 hover:bg-slate-700 font-semibold text-xs py-3 rounded-xl transition-colors"
            >
              Get Starter
            </button>
          </div>

          <div className="bg-gradient-to-b from-amber-500/10 to-slate-900 border-2 border-amber-500/50 p-6 rounded-3xl flex flex-col justify-between relative shadow-xl">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-500 text-slate-950 font-bold text-[10px] px-3 py-0.5 rounded-full uppercase tracking-wider">
              Most Popular
            </div>
            <div>
              <p className="text-sm font-bold text-amber-400 mb-1">Professional</p>
              <div className="flex items-baseline space-x-1 mb-4">
                <span className="text-3xl font-black text-white">$49</span>
                <span className="text-xs text-slate-400">/ month</span>
              </div>
              <p className="text-xs text-slate-400 mb-6">Advanced features for growing SMEs and expanding sales teams.</p>
              <ul className="space-y-2.5 text-xs text-slate-300 mb-6">
                <li className="flex items-center space-x-2"><CheckCircle2 className="w-3.5 h-3.5 text-amber-400" /><span>Unlimited Customers & Products</span></li>
                <li className="flex items-center space-x-2"><CheckCircle2 className="w-3.5 h-3.5 text-amber-400" /><span>Advanced Approvals & Audit Trail</span></li>
                <li className="flex items-center space-x-2"><CheckCircle2 className="w-3.5 h-3.5 text-amber-400" /><span>Multi-Currency & Tax Config</span></li>
                <li className="flex items-center space-x-2"><CheckCircle2 className="w-3.5 h-3.5 text-amber-400" /><span>Priority Gemini AI Assistant</span></li>
              </ul>
            </div>
            <button 
              onClick={() => onOpenAuth(true)}
              className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs py-3 rounded-xl transition-colors shadow-md"
            >
              Get Professional
            </button>
          </div>

          <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-3xl flex flex-col justify-between">
            <div>
              <p className="text-sm font-bold text-slate-300 mb-1">Business</p>
              <div className="flex items-baseline space-x-1 mb-4">
                <span className="text-3xl font-black text-white">$99</span>
                <span className="text-xs text-slate-400">/ month</span>
              </div>
              <p className="text-xs text-slate-400 mb-6">Robust solutions for multi-branch corporations and finance departments.</p>
              <ul className="space-y-2.5 text-xs text-slate-300 mb-6">
                <li className="flex items-center space-x-2"><CheckCircle2 className="w-3.5 h-3.5 text-amber-400" /><span>All Professional Features</span></li>
                <li className="flex items-center space-x-2"><CheckCircle2 className="w-3.5 h-3.5 text-amber-400" /><span>Multi-Workspace Support</span></li>
                <li className="flex items-center space-x-2"><CheckCircle2 className="w-3.5 h-3.5 text-amber-400" /><span>Advanced Business Reports</span></li>
              </ul>
            </div>
            <button 
              onClick={() => onOpenAuth(true)}
              className="w-full bg-slate-800 hover:bg-slate-700 font-semibold text-xs py-3 rounded-xl transition-colors"
            >
              Get Business
            </button>
          </div>

          <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-3xl flex flex-col justify-between">
            <div>
              <p className="text-sm font-bold text-slate-300 mb-1">Enterprise</p>
              <div className="flex items-baseline space-x-1 mb-4">
                <span className="text-2xl font-black text-white">Custom</span>
              </div>
              <p className="text-xs text-slate-400 mb-6">Dedicated deployment, custom security compliance, and SLAs.</p>
              <ul className="space-y-2.5 text-xs text-slate-300 mb-6">
                <li className="flex items-center space-x-2"><CheckCircle2 className="w-3.5 h-3.5 text-amber-400" /><span>Dedicated Infrastructure</span></li>
                <li className="flex items-center space-x-2"><CheckCircle2 className="w-3.5 h-3.5 text-amber-400" /><span>Custom Integrations & ERP Sync</span></li>
                <li className="flex items-center space-x-2"><CheckCircle2 className="w-3.5 h-3.5 text-amber-400" /><span>24/7 Priority Support</span></li>
              </ul>
            </div>
            <button 
              onClick={() => onOpenAuth(true)}
              className="w-full bg-slate-800 hover:bg-slate-700 font-semibold text-xs py-3 rounded-xl transition-colors"
            >
              Contact Sales
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-900 py-12 px-6 max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between text-xs text-slate-500">
        <div className="flex items-center space-x-3 mb-4 md:mb-0">
          <div className="w-6 h-6 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-xs">
            G
          </div>
          <span className="font-semibold text-slate-300">GIRMAIC AI TECHNOLOGY & INNOVATION CENTER</span>
        </div>
        <p>© 2026 GIRMAIC OMNIBRAIN™. Building Intelligence. Empowering Humanity. Transforming the World.</p>
      </footer>
    </div>
  );
};
