import React from 'react';
import { useApp, AppView } from '../context/AppContext';
import { 
  LayoutDashboard, Users, Package, FileText, ShoppingCart, 
  Receipt, Sparkles, CheckSquare, BarChart3, Crown, Settings, HelpCircle, 
  ChevronRight 
} from 'lucide-react';

export const Sidebar: React.FC = () => {
  const { view, setView, approvals } = useApp();

  const pendingApprovalsCount = approvals.filter(a => a.status === 'Pending').length;

  const navItems: { id: AppView; label: string; icon: React.ComponentType<{ className?: string }>; badge?: number }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'customers', label: 'Customer CRM', icon: Users },
    { id: 'products', label: 'Products & Catalogue', icon: Package },
    { id: 'quotations', label: 'AI Quotations', icon: FileText },
    { id: 'orders', label: 'Order Management', icon: ShoppingCart },
    { id: 'invoices', label: 'Invoice Tracking', icon: Receipt },
    { id: 'ai_assistant', label: 'AI Omnibrain™ Assistant', icon: Sparkles },
    { id: 'approvals', label: 'Approvals & Audit', icon: CheckSquare, badge: pendingApprovalsCount },
    { id: 'reports', label: 'Business Reports', icon: BarChart3 },
    { id: 'subscription', label: 'Subscription Plan', icon: Crown },
    { id: 'settings', label: 'Settings', icon: Settings },
    { id: 'help', label: 'Help & Support', icon: HelpCircle },
  ];

  return (
    <aside className="w-64 bg-slate-950 border-r border-slate-800 flex flex-col justify-between shrink-0 min-h-[calc(100vh-65px)]">
      <div className="p-4 space-y-1">
        <div className="px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
          Operations Navigation
        </div>
        {navItems.map(item => {
          const Icon = item.icon;
          const isActive = view === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setView(item.id)}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all group ${
                isActive 
                  ? 'bg-gradient-to-r from-amber-500/20 to-amber-500/5 text-amber-300 border border-amber-500/30 shadow-sm' 
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
              }`}
            >
              <div className="flex items-center space-x-3">
                <Icon className={`w-4 h-4 transition-colors ${isActive ? 'text-amber-400' : 'text-slate-400 group-hover:text-slate-200'}`} />
                <span>{item.label}</span>
              </div>
              <div className="flex items-center space-x-1.5">
                {item.badge !== undefined && item.badge > 0 && (
                  <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-500 text-slate-950">
                    {item.badge}
                  </span>
                )}
                <ChevronRight className={`w-3.5 h-3.5 transition-transform ${isActive ? 'text-amber-400 translate-x-0.5' : 'text-slate-700 opacity-0 group-hover:opacity-100'}`} />
              </div>
            </button>
          );
        })}
      </div>

      <div className="p-4 m-3 rounded-2xl bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800/80 text-center">
        <div className="w-8 h-8 mx-auto mb-2 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center border border-amber-500/20">
          <Sparkles className="w-4 h-4" />
        </div>
        <p className="text-xs font-bold text-white mb-1">GIRMAIC OMNIBRAIN™</p>
        <p className="text-[11px] text-slate-400 mb-3 leading-relaxed">
          Building Intelligence. Empowering Humanity. Transforming the World.
        </p>
        <div className="text-[10px] text-amber-300 font-medium bg-amber-500/10 py-1 px-2 rounded-lg border border-amber-500/20">
          Enterprise Secure Mode
        </div>
      </div>
    </aside>
  );
};
