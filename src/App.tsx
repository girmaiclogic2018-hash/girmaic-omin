/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { LandingPage } from './components/LandingPage';
import { AuthModal } from './components/AuthModal';
import { OfflineIndicator } from './components/OfflineIndicator';
import { DashboardView } from './components/DashboardView';
import { CustomersView } from './components/CustomersView';
import { ProductsView } from './components/ProductsView';
import { QuotationsView } from './components/QuotationsView';
import { OrdersView } from './components/OrdersView';
import { InvoicesView } from './components/InvoicesView';
import { AIAssistantView } from './components/AIAssistantView';
import { ApprovalsView } from './components/ApprovalsView';
import { ReportsView } from './components/ReportsView';
import { SubscriptionView } from './components/SubscriptionView';
import { SettingsView } from './components/SettingsView';
import { HelpView } from './components/HelpView';

const MainContent: React.FC = () => {
  const { view } = useApp();
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [initialIsRegister, setInitialIsRegister] = useState(false);

  const handleOpenAuth = (isRegister = false) => {
    setInitialIsRegister(isRegister);
    setIsAuthOpen(true);
  };

  if (view === 'landing') {
    return (
      <>
        <LandingPage onOpenAuth={handleOpenAuth} />
        <AuthModal 
          isOpen={isAuthOpen} 
          onClose={() => setIsAuthOpen(false)} 
          initialIsRegister={initialIsRegister} 
        />
        <OfflineIndicator />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans flex flex-col selection:bg-amber-500 selection:text-slate-950">
      <Navbar />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 overflow-y-auto p-6 lg:p-8 bg-slate-950">
          <div className="max-w-7xl mx-auto">
            {view === 'dashboard' && <DashboardView />}
            {view === 'customers' && <CustomersView />}
            {view === 'products' && <ProductsView />}
            {view === 'quotations' && <QuotationsView />}
            {view === 'orders' && <OrdersView />}
            {view === 'invoices' && <InvoicesView />}
            {view === 'ai_assistant' && <AIAssistantView />}
            {view === 'approvals' && <ApprovalsView />}
            {view === 'reports' && <ReportsView />}
            {view === 'subscription' && <SubscriptionView />}
            {view === 'settings' && <SettingsView />}
            {view === 'help' && <HelpView />}
          </div>
        </main>
      </div>
      <OfflineIndicator />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}
