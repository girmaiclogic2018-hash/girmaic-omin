import React from 'react';
import { useApp } from '../context/AppContext';
import { PWAInstallButton } from './PWAInstallButton';
import { 
  Building2, Globe, Shield, LogOut, User, Bell, Sparkles, ChevronDown 
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const { 
    organization, setOrganization, currentUser, logout, setView, view, approvals 
  } = useApp();

  const [showUserMenu, setShowUserMenu] = React.useState(false);
  const [showCurrencyMenu, setShowCurrencyMenu] = React.useState(false);

  const pendingApprovalsCount = approvals.filter(a => a.status === 'Pending').length;

  const currencies = ['ETB', 'USD', 'EUR', 'GBP'];

  return (
    <header className="bg-slate-950 text-white border-b border-slate-800 sticky top-0 z-40 px-6 py-3.5 flex items-center justify-between shadow-md">
      <div className="flex items-center space-x-4">
        <div 
          onClick={() => setView('dashboard')}
          className="flex items-center space-x-3 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-amber-300 flex items-center justify-center shadow-lg shadow-amber-500/20 group-hover:scale-105 transition-transform">
            <Sparkles className="w-5 h-5 text-slate-950" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-white via-slate-100 to-amber-200 bg-clip-text text-transparent">
                GIRMAIC OMNIBRAIN™
              </span>
              <span className="text-[10px] font-semibold bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded-full border border-amber-500/30">
                v1.0
              </span>
            </div>
            <p className="text-xs text-slate-400 font-medium truncate max-w-xs">
              {organization.name} ({organization.country})
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-center space-x-4">
        {/* PWA Install Button */}
        <PWAInstallButton />

        {/* Currency Selector */}
        <div className="relative">
          <button 
            onClick={() => setShowCurrencyMenu(!showCurrencyMenu)}
            className="flex items-center space-x-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-700 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-200 transition-colors"
          >
            <Globe className="w-3.5 h-3.5 text-amber-400" />
            <span>{organization.currency}</span>
            <ChevronDown className="w-3 h-3 text-slate-400" />
          </button>

          {showCurrencyMenu && (
            <div className="absolute right-0 mt-2 w-36 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl py-1 z-50">
              {currencies.map(curr => (
                <button
                  key={curr}
                  onClick={() => {
                    setOrganization(prev => ({ ...prev, currency: curr }));
                    setShowCurrencyMenu(false);
                  }}
                  className={`w-full text-left px-4 py-2 text-xs flex items-center justify-between hover:bg-slate-800 ${organization.currency === curr ? 'text-amber-400 font-bold bg-slate-800/50' : 'text-slate-300'}`}
                >
                  <span>{curr}</span>
                  {organization.currency === curr && <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Approvals Notification Bell */}
        <button 
          onClick={() => setView('approvals')}
          className="relative p-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-white transition-colors"
          title="Approval Center"
        >
          <Bell className="w-4 h-4" />
          {pendingApprovalsCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-amber-500 text-slate-950 font-bold text-[10px] w-4 h-4 rounded-full flex items-center justify-center shadow">
              {pendingApprovalsCount}
            </span>
          )}
        </button>

        {/* User Profile & Menu */}
        <div className="relative">
          <button 
            onClick={() => setShowUserMenu(!showUserMenu)}
            className="flex items-center space-x-3 bg-slate-900 hover:bg-slate-800 border border-slate-700 pl-3 pr-2.5 py-1.5 rounded-xl transition-colors"
          >
            <div className="w-7 h-7 rounded-lg bg-amber-500/20 text-amber-300 font-bold text-xs flex items-center justify-center border border-amber-500/30">
              {currentUser?.name ? currentUser.name.charAt(0) : 'G'}
            </div>
            <div className="text-left hidden md:block">
              <p className="text-xs font-semibold text-white truncate max-w-[120px]">{currentUser?.name || 'User'}</p>
              <p className="text-[10px] text-amber-400 flex items-center space-x-1">
                <Shield className="w-2.5 h-2.5 inline mr-0.5" />
                <span>{currentUser?.role || 'Member'}</span>
              </p>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>

          {showUserMenu && (
            <div className="absolute right-0 mt-2 w-56 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl py-2 z-50">
              <div className="px-4 py-2 border-b border-slate-800">
                <p className="text-xs font-bold text-white">{currentUser?.name}</p>
                <p className="text-[11px] text-slate-400 truncate">{currentUser?.email}</p>
                <div className="mt-1.5 inline-flex items-center px-2 py-0.5 rounded text-[10px] bg-amber-500/20 text-amber-300 border border-amber-500/30 font-medium">
                  Workspace: {organization.name}
                </div>
              </div>

              <div className="py-1">
                <button
                  onClick={() => { setView('settings'); setShowUserMenu(false); }}
                  className="w-full text-left px-4 py-2 text-xs text-slate-300 hover:bg-slate-800 hover:text-white flex items-center space-x-2"
                >
                  <Building2 className="w-3.5 h-3.5 text-slate-400" />
                  <span>Organization Settings</span>
                </button>
                <button
                  onClick={() => { setView('subscription'); setShowUserMenu(false); }}
                  className="w-full text-left px-4 py-2 text-xs text-slate-300 hover:bg-slate-800 hover:text-white flex items-center space-x-2"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>Subscription Plan ({organization.subscriptionPlan})</span>
                </button>
              </div>

              <div className="border-t border-slate-800 pt-1">
                <button
                  onClick={() => { logout(); setShowUserMenu(false); }}
                  className="w-full text-left px-4 py-2 text-xs text-rose-400 hover:bg-rose-500/10 flex items-center space-x-2 font-medium"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
