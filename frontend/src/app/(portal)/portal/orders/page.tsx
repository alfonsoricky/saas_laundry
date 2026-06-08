'use client';

import { Package, Clock, CheckCircle, Truck } from 'lucide-react';

export default function CustomerOrdersPage() {
  const orders = [
    { id: 'INV-20260608-0001', date: '08 Jun 2026', status: 'IN_PROGRESS', statusLabel: 'In Progress', total: 'Rp 65.000', items: 12 },
    { id: 'INV-20260607-0003', date: '07 Jun 2026', status: 'READY', statusLabel: 'Ready for Pickup', total: 'Rp 120.000', items: 24 },
    { id: 'INV-20260520-0012', date: '20 May 2026', status: 'COMPLETED', statusLabel: 'Completed', total: 'Rp 45.000', items: 8 },
  ];

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'IN_PROGRESS':
        return { color: 'bg-amber-50 text-amber-700 border-amber-200', icon: Clock, dotColor: 'bg-amber-500' };
      case 'READY':
        return { color: 'bg-blue-50 text-blue-700 border-blue-200', icon: Truck, dotColor: 'bg-blue-500' };
      case 'COMPLETED':
        return { color: 'bg-gray-50 text-gray-500 border-gray-200', icon: CheckCircle, dotColor: 'bg-gray-400' };
      default:
        return { color: 'bg-gray-50 text-gray-500 border-gray-200', icon: Package, dotColor: 'bg-gray-400' };
    }
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
        <h1 className="text-2xl font-bold text-gray-900">My Orders</h1>
        <p className="text-gray-500 text-sm mt-1">Track the status of your laundry in real-time.</p>
      </div>

      <div className="space-y-4">
        {orders.map((order) => {
          const config = getStatusConfig(order.status);
          const StatusIcon = config.icon;
          return (
            <div key={order.id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5 cursor-pointer">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 flex-shrink-0">
                    <Package size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">{order.id}</h3>
                    <p className="text-sm text-gray-400 mt-0.5">{order.date} • {order.items} items</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div className="font-bold text-gray-900">{order.total}</div>
                  </div>
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border ${config.color}`}>
                    <div className={`w-1.5 h-1.5 rounded-full ${config.dotColor}`}></div>
                    {order.statusLabel}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
