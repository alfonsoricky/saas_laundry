'use client';

import { ShoppingBag, DollarSign, Shirt, Plus, ShoppingCart, Receipt } from 'lucide-react';
import Link from 'next/link';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function DashboardHome() {
  const chartData = [
    { name: 'Mon', transactions: 12 },
    { name: 'Tue', transactions: 19 },
    { name: 'Wed', transactions: 15 },
    { name: 'Thu', transactions: 22 },
    { name: 'Fri', transactions: 30 },
    { name: 'Sat', transactions: 45 },
    { name: 'Sun', transactions: 38 },
  ];

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Today's Overview</h1>
          <p className="text-gray-500 text-sm mt-1">Real-time operational metrics for your laundry branch.</p>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/dashboard/pos" className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors shadow-sm shadow-indigo-200 flex items-center gap-2">
            <Plus size={16} />
            New Order
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
          <div className="flex justify-between items-start">
            <div className="text-xs font-bold text-gray-500 uppercase tracking-wider">Total Transactions</div>
            <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600">
              <ShoppingBag size={16} />
            </div>
          </div>
          <div className="mt-4">
            <div className="text-3xl font-bold text-gray-900">12</div>
            <div className="flex items-center gap-2 mt-2">
              <span className="text-xs font-bold text-green-600 bg-green-50 px-1.5 py-0.5 rounded">+4</span>
              <span className="text-xs text-gray-400">vs yesterday</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
          <div className="flex justify-between items-start">
            <div className="text-xs font-bold text-gray-500 uppercase tracking-wider">Today's Revenue</div>
            <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600">
              <DollarSign size={16} />
            </div>
          </div>
          <div className="mt-4">
            <div className="text-3xl font-bold text-gray-900">Rp 425K</div>
            <div className="flex items-center gap-2 mt-2">
              <span className="text-xs font-bold text-green-600 bg-green-50 px-1.5 py-0.5 rounded">+12%</span>
              <span className="text-xs text-gray-400">vs yesterday</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
          <div className="flex justify-between items-start">
            <div className="text-xs font-bold text-gray-500 uppercase tracking-wider">Ready for Pickup</div>
            <div className="w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center text-amber-600">
              <Shirt size={16} />
            </div>
          </div>
          <div className="mt-4">
            <div className="text-3xl font-bold text-gray-900">8</div>
            <div className="flex items-center gap-2 mt-2">
              <span className="text-xs text-gray-400">Orders completed</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-2">
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-lg font-bold text-gray-900">Weekly Traffic</h2>
              <p className="text-sm text-gray-500">Transactions count per day</p>
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#94a3b8', fontSize: 12 }} 
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#94a3b8', fontSize: 12 }}
                />
                <Tooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar 
                  dataKey="transactions" 
                  fill="#c7d2fe" 
                  radius={[4, 4, 0, 0]} 
                  barSize={32}
                  activeBar={{ fill: '#4f46e5' }}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col">
          <div className="mb-6">
            <h2 className="text-lg font-bold text-gray-900">Quick Actions</h2>
            <p className="text-sm text-gray-500">Common tasks</p>
          </div>
          
          <div className="flex-1 space-y-3">
            <Link href="/dashboard/pos" className="flex items-center justify-between p-4 rounded-xl border border-gray-100 hover:border-indigo-200 hover:bg-indigo-50 transition-colors group">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-indigo-100 flex items-center justify-center text-indigo-600 group-hover:bg-white transition-colors">
                  <ShoppingCart size={20} />
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Cashier (POS)</div>
                  <div className="text-xs text-gray-500">Create new walk-in order</div>
                </div>
              </div>
            </Link>
            
            <Link href="/dashboard/b2b-invoices" className="flex items-center justify-between p-4 rounded-xl border border-gray-100 hover:border-indigo-200 hover:bg-indigo-50 transition-colors group">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-indigo-100 flex items-center justify-center text-indigo-600 group-hover:bg-white transition-colors">
                  <Receipt size={20} />
                </div>
                <div>
                  <div className="font-semibold text-gray-900">B2B Invoicing</div>
                  <div className="text-xs text-gray-500">Generate hotel/villa bills</div>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
