'use client';

import { useState } from 'react';
import { Search, Plus, Minus, ShoppingCart, X, User, Phone, MapPin } from 'lucide-react';

export default function POSPage() {
  const [items, setItems] = useState([
    { id: 1, name: 'Cuci Express (Kiloan)', unit: 'KG', qty: 0, price: 6000 },
    { id: 2, name: 'Sprei Hotel', unit: 'PCS', qty: 0, price: 5000 },
    { id: 3, name: 'Bedcover', unit: 'SET', qty: 0, price: 12000 },
    { id: 4, name: 'Handuk Besar', unit: 'PCS', qty: 0, price: 3000 },
    { id: 5, name: 'Selimut Tebal', unit: 'PCS', qty: 0, price: 8000 },
    { id: 6, name: 'Gordyn / Curtain', unit: 'M', qty: 0, price: 10000 },
  ]);
  const [searchTerm, setSearchTerm] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');

  const updateQty = (id: number, delta: number) => {
    setItems(items.map(item => {
      if (item.id === id) {
        return { ...item, qty: Math.max(0, item.qty + delta) };
      }
      return item;
    }));
  };

  const selectedItems = items.filter(i => i.qty > 0);
  const total = selectedItems.reduce((sum, item) => sum + (item.qty * item.price), 0);
  const filteredItems = items.filter(i => i.name.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-2">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Point of Sales</h1>
          <p className="text-gray-500 text-sm mt-1">Create a new laundry order for walk-in or B2B customers.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Service Catalog */}
        <div className="lg:col-span-2 space-y-5">
          {/* Customer Info */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">Customer Info</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <User size={16} className="text-gray-400" />
                </div>
                <input 
                  type="text"
                  placeholder="Customer name"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="block w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-gray-50 focus:bg-white transition-all placeholder-gray-400"
                />
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <Phone size={16} className="text-gray-400" />
                </div>
                <input 
                  type="text"
                  placeholder="Phone number"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="block w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-gray-50 focus:bg-white transition-all placeholder-gray-400"
                />
              </div>
            </div>
          </div>

          {/* Service Catalog */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-5 border-b border-gray-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider">Service Catalog</h3>
              <div className="relative w-full sm:w-64">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <Search size={16} className="text-gray-400" />
                </div>
                <input 
                  type="text"
                  placeholder="Search services..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="block w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-gray-50 focus:bg-white transition-all placeholder-gray-400"
                />
              </div>
            </div>
            <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {filteredItems.map(item => (
                <div 
                  key={item.id} 
                  className={`border rounded-xl p-4 transition-all duration-200 ${
                    item.qty > 0 
                      ? 'border-blue-200 bg-blue-50/50 shadow-sm' 
                      : 'border-gray-100 bg-white hover:border-gray-200 hover:shadow-sm'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="font-semibold text-gray-900">{item.name}</div>
                      <div className="text-xs text-gray-400 mt-0.5">Unit: {item.unit}</div>
                    </div>
                    <div className="text-blue-600 font-bold text-sm">
                      Rp {item.price.toLocaleString('id-ID')}
                    </div>
                  </div>
                  
                  <div className="mt-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => updateQty(item.id, -1)}
                        className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50 transition-colors disabled:opacity-30"
                        disabled={item.qty === 0}
                      >
                        <Minus size={14} />
                      </button>
                      <span className="w-10 text-center font-bold text-gray-900 text-sm">{item.qty}</span>
                      <button 
                        onClick={() => updateQty(item.id, 1)}
                        className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center hover:bg-blue-200 transition-colors"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    {item.qty > 0 && (
                      <div className="text-sm font-bold text-gray-700">
                        Rp {(item.qty * item.price).toLocaleString('id-ID')}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Cart Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm flex flex-col sticky top-24">
            <div className="p-5 border-b border-gray-100 flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600">
                <ShoppingCart size={16} />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-sm">Order Summary</h3>
                <p className="text-xs text-gray-400">{selectedItems.length} item(s) selected</p>
              </div>
            </div>

            <div className="p-5 flex-1 min-h-[200px]">
              {selectedItems.length === 0 ? (
                <div className="flex flex-col items-center justify-center text-center py-10 text-gray-400">
                  <ShoppingCart size={32} className="mb-3 opacity-30" />
                  <p className="text-sm">Cart is empty.</p>
                  <p className="text-xs mt-1">Select services to get started.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {selectedItems.map(item => (
                    <div key={item.id} className="flex justify-between items-center text-sm">
                      <div>
                        <div className="text-gray-800 font-medium">{item.name}</div>
                        <div className="text-xs text-gray-400">
                          {item.qty} × Rp {item.price.toLocaleString('id-ID')}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-gray-900">
                          Rp {(item.qty * item.price).toLocaleString('id-ID')}
                        </span>
                        <button 
                          onClick={() => updateQty(item.id, -item.qty)}
                          className="text-gray-300 hover:text-red-500 transition-colors"
                        >
                          <X size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="p-5 border-t border-gray-100 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-gray-500">Subtotal</span>
                <span className="font-bold text-gray-900">Rp {total.toLocaleString('id-ID')}</span>
              </div>
              <div className="h-px bg-gray-100"></div>
              <div className="flex justify-between items-center">
                <span className="text-base font-bold text-gray-900">Total</span>
                <span className="text-xl font-bold text-blue-600">Rp {total.toLocaleString('id-ID')}</span>
              </div>
              <button 
                disabled={total === 0}
                className="w-full py-3 bg-blue-600 text-white rounded-xl font-semibold text-sm hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-sm shadow-blue-200 flex items-center justify-center gap-2 active:scale-[0.98]"
              >
                <ShoppingCart size={16} />
                Process Order
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
