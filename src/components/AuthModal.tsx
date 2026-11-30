import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { X, Sparkles, Lock, Mail, User, Shield, Building } from 'lucide-react';
import { UserRole } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialIsRegister?: boolean;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, initialIsRegister = false }) => {
  const { login, organization, setOrganization } = useApp();
  const [isRegister, setIsRegister] = useState(initialIsRegister);
  const [email, setEmail] = useState('girma@addistechsolutions.et');
  const [name, setName] = useState('Ato Girma Bekele');
  const [role, setRole] = useState<UserRole>('Owner');
  const [workspaceName, setWorkspaceName] = useState(organization.name);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isRegister && workspaceName) {
      setOrganization(prev => ({ ...prev, name: workspaceName }));
    }
    login(email, role);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 w-full max-w-md rounded-3xl p-8 shadow-2xl relative animate-in fade-in zoom-in-95 duration-200">
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 text-slate-400 hover:text-white p-2 rounded-full hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-amber-300 flex items-center justify-center shadow-lg shadow-amber-500/20">
            <Sparkles className="w-5 h-5 text-slate-950" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white">
              {isRegister ? 'Create Your Enterprise Workspace' : 'Sign In to GIRMAIC OMNIBRAIN™'}
            </h2>
            <p className="text-xs text-slate-400">Secure AI Business Operations Assistant</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {isRegister && (
            <>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3.5 top-3 w-4 h-4 text-slate-500" />
                  <input 
                    type="text" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 pl-10 text-xs text-white focus:outline-none focus:border-amber-500"
                    placeholder="e.g. Ato Girma Bekele"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Business / Workspace Name</label>
                <div className="relative">
                  <Building className="absolute left-3.5 top-3 w-4 h-4 text-slate-500" />
                  <input 
                    type="text" 
                    value={workspaceName}
                    onChange={(e) => setWorkspaceName(e.target.value)}
                    required
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 pl-10 text-xs text-white focus:outline-none focus:border-amber-500"
                    placeholder="e.g. Addis Tech Solutions PLC"
                  />
                </div>
              </div>
            </>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">Work Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-3 w-4 h-4 text-slate-500" />
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 pl-10 text-xs text-white focus:outline-none focus:border-amber-500"
                placeholder="name@company.com"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">Password</label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-3 w-4 h-4 text-slate-500" />
              <input 
                type="password" 
                defaultValue="secret123"
                required
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 pl-10 text-xs text-white focus:outline-none focus:border-amber-500"
                placeholder="••••••••"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">Assigned Role</label>
            <div className="relative">
              <Shield className="absolute left-3.5 top-3 w-4 h-4 text-slate-500" />
              <select 
                value={role}
                onChange={(e) => setRole(e.target.value as UserRole)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 pl-10 text-xs text-white focus:outline-none focus:border-amber-500 appearance-none"
              >
                <option value="Owner">Business Owner (Full Access)</option>
                <option value="Administrator">Administrator (Setup & Approvals)</option>
                <option value="Manager">Manager (Operations & Reports)</option>
                <option value="Sales">Sales Employee (Quotes & Customers)</option>
                <option value="Finance">Finance Employee (Invoices & Payments)</option>
                <option value="Viewer">Read-only Viewer</option>
              </select>
            </div>
          </div>

          <button 
            type="submit"
            className="w-full bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 font-bold text-xs py-3.5 rounded-xl shadow-lg shadow-amber-500/20 transition-all mt-2"
          >
            {isRegister ? 'Initialize Workspace & Start' : 'Sign In to Workspace'}
          </button>

          <div className="text-center pt-2">
            <button 
              type="button"
              onClick={() => setIsRegister(!isRegister)}
              className="text-xs text-amber-400 hover:underline font-medium"
            >
              {isRegister ? 'Already have a workspace? Sign In' : "Don't have a workspace? Create one"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
