import React from 'react';
import { useApp } from '../context/AppContext';
import { Crown, CheckCircle2, Sparkles, Building } from 'lucide-react';

export const SubscriptionView: React.FC = () => {
  const { organization, setOrganization } = useApp();

  const plans = [
    { name: 'Starter', price: '$19', desc: 'Essential tools for small sole proprietorships.', limit: '100 Customers' },
    { name: 'Professional', price: '$49', desc: 'Advanced features for growing SMEs.', limit: 'Unlimited Customers & Products' },
    { name: 'Business', price: '$99', desc: 'Robust solutions for multi-branch corporations.', limit: 'Multi-Workspace Support' },
    { name: 'Enterprise', price: 'Custom', desc: 'Dedicated deployment and SLAs.', limit: 'Dedicated Infrastructure' },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-slate-900 to-slate-950 border border-slate-800 p-8 rounded-3xl">
        <div className="flex items-center space-x-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center border border-amber-500/20">
            <Crown className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-black text-white">Subscription & Billing</h1>
            <p className="text-xs text-slate-400">Current Plan: <strong className="text-amber-400">{organization.subscriptionPlan} Tier</strong></p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {plans.map(p => {
          const isCurrent = organization.subscriptionPlan === p.name;
          return (
            <div key={p.name} className={`bg-slate-900 border rounded-3xl p-6 flex flex-col justify-between ${isCurrent ? 'border-amber-500 shadow-xl bg-gradient-to-b from-amber-500/5 to-slate-900' : 'border-slate-800'}`}>
              <div>
                <div className="flex justify-between items-center mb-3">
                  <h3 className="text-sm font-bold text-white">{p.name}</h3>
                  {isCurrent && (
                    <span className="text-[10px] font-bold bg-amber-500 text-slate-950 px-2.5 py-0.5 rounded-full">
                      Active
                    </span>
                  )}
                </div>
                <div className="flex items-baseline space-x-1 mb-4">
                  <span className="text-3xl font-black text-white">{p.price}</span>
                  {p.price !== 'Custom' && <span className="text-xs text-slate-400">/ month</span>}
                </div>
                <p className="text-xs text-slate-400 mb-6">{p.desc}</p>
                <p className="text-xs font-semibold text-amber-400 mb-6 flex items-center">
                  <CheckCircle2 className="w-3.5 h-3.5 mr-1.5 inline" /> {p.limit}
                </p>
              </div>

              <button 
                onClick={() => setOrganization(prev => ({ ...prev, subscriptionPlan: p.name as any }))}
                disabled={isCurrent}
                className={`w-full py-3 rounded-xl text-xs font-bold transition-all ${
                  isCurrent 
                    ? 'bg-slate-800 text-slate-400 cursor-not-allowed' 
                    : 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-md'
                }`}
              >
                {isCurrent ? 'Current Plan' : `Switch to ${p.name}`}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
