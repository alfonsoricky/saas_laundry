'use client';

import { FileText, DollarSign, Clock, AlertTriangle, Plus } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function AdminDashboardPage() {
  const chartData = [
    { name: 'Jan', revenue: 0.8 },
    { name: 'Feb', revenue: 1.7 },
    { name: 'Mar', revenue: 2.2 },
    { name: 'Apr', revenue: 2.6 },
    { name: 'May', revenue: 3.4 },
    { name: 'Jun', revenue: 0.4 },
  ];

  const topClients = [
    { name: 'Acme Corp', value: 'Rp 1.2M', percentage: 100 },
    { name: 'Globex Inc', value: 'Rp 850Jt', percentage: 70 },
    { name: 'Soylent Corp', value: 'Rp 620Jt', percentage: 50 },
    { name: 'Initech', value: 'Rp 450Jt', percentage: 35 },
    { name: 'Umbrella Corp', value: 'Rp 280Jt', percentage: 20 },
  ];

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Overview</h1>
          <p className="text-gray-500 text-sm mt-1">Real-time billing metrics for the current fiscal quarter.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors shadow-sm flex items-center gap-2">
            <span className="w-4 h-4 rounded border border-gray-300 flex items-center justify-center">📅</span>
            This Quarter
          </button>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors shadow-sm shadow-blue-200 flex items-center gap-2">
            <Plus size={16} />
            New Invoice
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Card 1 */}
        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
          <div className="flex justify-between items-start">
            <div className="text-xs font-bold text-gray-500 uppercase tracking-wider">Total Invoices</div>
            <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600">
              <FileText size={16} />
            </div>
          </div>
          <div className="mt-4">
            <div className="text-3xl font-bold text-gray-900">1,248</div>
            <div className="flex items-center gap-2 mt-2">
              <span className="text-xs font-bold text-green-600 bg-green-50 px-1.5 py-0.5 rounded">+12.5%</span>
              <span className="text-xs text-gray-400">vs last period</span>
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
          <div className="flex justify-between items-start">
            <div className="text-xs font-bold text-gray-500 uppercase tracking-wider">Total Revenue</div>
            <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600">
              <DollarSign size={16} />
            </div>
          </div>
          <div className="mt-4">
            <div className="text-3xl font-bold text-gray-900">Rp 3.4M</div>
            <div className="flex items-center gap-2 mt-2">
              <span className="text-xs font-bold text-green-600 bg-green-50 px-1.5 py-0.5 rounded">+8.2%</span>
              <span className="text-xs text-gray-400">vs last period</span>
            </div>
          </div>
        </div>

        {/* Card 3 */}
        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
          <div className="flex justify-between items-start">
            <div className="text-xs font-bold text-gray-500 uppercase tracking-wider">Outstanding</div>
            <div className="w-8 h-8 rounded-lg bg-yellow-50 flex items-center justify-center text-yellow-600">
              <Clock size={16} />
            </div>
          </div>
          <div className="mt-4">
            <div className="text-3xl font-bold text-gray-900">Rp 845Jt</div>
            <div className="flex items-center gap-2 mt-2">
              <span className="text-xs font-medium text-gray-600">342</span>
              <span className="text-xs text-gray-400">invoices pending</span>
            </div>
          </div>
        </div>

        {/* Card 4 */}
        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
          <div className="flex justify-between items-start">
            <div className="text-xs font-bold text-gray-500 uppercase tracking-wider">Overdue</div>
            <div className="w-8 h-8 rounded-lg bg-red-50 flex items-center justify-center text-red-600">
              <AlertTriangle size={16} />
            </div>
          </div>
          <div className="mt-4">
            <div className="text-3xl font-bold text-gray-900">Rp 128Jt</div>
            <div className="flex items-center gap-2 mt-2">
              <span className="text-xs text-red-500 font-medium flex items-center gap-1">
                <AlertTriangle size={12} />
                Requires immediate action
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-2">
        {/* Chart Section */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-lg font-bold text-gray-900">Revenue Trend</h2>
              <p className="text-sm text-gray-500">Monthly collection vs projected</p>
            </div>
            <button className="text-gray-400 hover:text-gray-600">
              <div className="flex gap-1">
                <div className="w-1 h-1 bg-current rounded-full"></div>
                <div className="w-1 h-1 bg-current rounded-full"></div>
                <div className="w-1 h-1 bg-current rounded-full"></div>
              </div>
            </button>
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
                  tickFormatter={(val) => `Rp ${val}M`}
                />
                <Tooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar 
                  dataKey="revenue" 
                  fill="#bfdbfe" 
                  radius={[4, 4, 0, 0]} 
                  barSize={32}
                  activeBar={{ fill: '#3b82f6' }}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Clients Section */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col">
          <div className="mb-6">
            <h2 className="text-lg font-bold text-gray-900">Top Clients</h2>
            <p className="text-sm text-gray-500">By revenue volume</p>
          </div>
          
          <div className="flex-1 space-y-6">
            {topClients.map((client) => (
              <div key={client.name}>
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-semibold text-gray-800">{client.name}</span>
                  <span className="font-bold text-gray-900">{client.value}</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-1.5">
                  <div 
                    className="bg-blue-600 h-1.5 rounded-full" 
                    style={{ width: `${client.percentage}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-4 border-t border-gray-100 text-center">
            <button className="text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors">
              View all clients →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
