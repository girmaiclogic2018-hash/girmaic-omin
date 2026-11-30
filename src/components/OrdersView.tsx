import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Order } from '../types';
import { 
  ShoppingCart, Search, Calendar, CheckCircle2, Clock, 
  Truck, ArrowRight, X, Building 
} from 'lucide-react';

export const OrdersView: React.FC = () => {
  const { orders, updateOrderStatus, organization } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const filteredOrders = orders.filter(o => 
    o.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    o.customerName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-6 rounded-3xl">
        <div>
          <h1 className="text-xl font-black text-white">Order Management</h1>
          <p className="text-xs text-slate-400 mt-1">Track orders converted from approved quotations, delivery dates, and fulfillment status.</p>
        </div>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-500" />
        <input 
          type="text" 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search orders by order number or customer..."
          className="w-full bg-slate-900 border border-slate-800 rounded-2xl px-4 py-2.5 pl-10 text-xs text-white focus:outline-none focus:border-amber-500"
        />
      </div>

      {/* Orders Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredOrders.map(o => (
          <div key={o.id} className="bg-slate-900 border border-slate-800 rounded-3xl p-6 flex flex-col justify-between hover:border-amber-500/40 transition-all group">
            <div>
              <div className="flex items-start justify-between mb-3">
                <span className="text-xs font-mono font-bold text-white">{o.orderNumber}</span>
                <span className={`text-[10px] px-2.5 py-1 rounded-full font-semibold ${
                  o.status === 'Completed' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                  o.status === 'Processing' ? 'bg-amber-500/10 text-amber-300 border border-amber-500/20' :
                  'bg-slate-800 text-slate-400'
                }`}>
                  {o.status}
                </span>
              </div>

              <h3 className="text-sm font-bold text-slate-200 mb-1">{o.customerName}</h3>
              <p className="text-[11px] text-slate-400 mb-4">Ordered: {o.orderDate} • Delivery: {o.expectedDeliveryDate}</p>

              <div className="space-y-1.5 mb-6 bg-slate-950/50 p-3 rounded-2xl border border-slate-800/80 text-xs text-slate-300">
                <p className="font-semibold text-white">Items: {o.items.length}</p>
                <p className="italic text-slate-400 truncate">Notes: {o.internalNotes}</p>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
              <div>
                <p className="text-[10px] text-slate-500 uppercase font-semibold">Order Total</p>
                <p className="text-base font-black text-amber-400">{o.total.toLocaleString()} <span className="text-xs font-normal text-slate-400">{o.currency}</span></p>
              </div>
              <div className="flex items-center space-x-2">
                <select 
                  value={o.status}
                  onChange={(e) => updateOrderStatus(o.id, e.target.value as any)}
                  className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:border-amber-500"
                >
                  <option value="New">New</option>
                  <option value="Confirmed">Confirmed</option>
                  <option value="Processing">Processing</option>
                  <option value="Completed">Completed</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
