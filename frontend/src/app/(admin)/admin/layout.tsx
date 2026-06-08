'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Cookies from 'js-cookie';
import Link from 'next/link';
import { LayoutDashboard, Users, Box, Receipt, BarChart2, Settings, LogOut, Building2 } from 'lucide-react';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    setMounted(true);
    const token = Cookies.get('token');
    if (!token) {
      router.push('/login');
    } else {
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        setUser(payload);
      } catch (e) {
        // ignore
      }
    }
  }, [router]);

  if (!mounted) return null;

  const handleLogout = () => {
    Cookies.remove('token');
    router.push('/login');
  };

  const navItems = [
    { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Tenants', href: '/admin/tenants', icon: Users },
    { name: 'Packages', href: '/admin/subscriptions', icon: Box },
    { name: 'Billings', href: '/admin/billings', icon: Receipt },
    { name: 'Reports', href: '/admin/reports', icon: BarChart2 },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex font-sans text-gray-800">
      {/* Sidebar */}
      <aside className="w-[260px] bg-white border-r border-gray-200 hidden md:flex flex-col flex-shrink-0">
        <div className="h-16 flex items-center px-6 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white">
              <Building2 size={18} />
            </div>
            <div>
              <h1 className="font-bold text-gray-900 leading-tight">BMS Enterprise</h1>
              <p className="text-[10px] text-blue-600 font-semibold uppercase tracking-wider">SaaS System</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname.startsWith(item.href);
            return (
              <Link 
                key={item.name} 
                href={item.href} 
                className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActive 
                    ? 'bg-blue-50 text-blue-700' 
                    : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <Icon size={18} className={isActive ? 'text-blue-600' : 'text-gray-400'} />
                {item.name}
              </Link>
            );
          })}
          
          <div className="pt-8 pb-2">
            <div className="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">System</div>
          </div>
          <Link 
            href="/admin/settings" 
            className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-gray-500 hover:bg-gray-50 hover:text-gray-900 transition-all duration-200"
          >
            <Settings size={18} className="text-gray-400" />
            Settings
          </Link>
        </nav>

        {/* User Profile Section */}
        <div className="p-4 border-t border-gray-100">
          <div className="bg-white border border-gray-200 rounded-xl p-3 flex flex-col gap-3 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-sm">
                AD
              </div>
              <div className="overflow-hidden">
                <div className="text-sm font-semibold text-gray-900 truncate">
                  {user?.email || 'admin@bms.com'}
                </div>
                <div className="inline-flex items-center px-2 py-0.5 mt-0.5 rounded-full bg-red-50 text-red-600 text-[10px] font-bold">
                  Super Admin
                </div>
              </div>
            </div>
            <div className="h-px bg-gray-100 w-full"></div>
            <button 
              onClick={handleLogout}
              className="flex items-center justify-center gap-2 w-full py-1.5 text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
            >
              <LogOut size={16} />
              Sign Out
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden relative">
        <header className="bg-white/80 backdrop-blur-md h-16 flex items-center px-8 justify-between border-b border-gray-200/50 sticky top-0 z-10">
          <div className="font-semibold text-gray-800 hidden md:block">
            {navItems.find(i => pathname.startsWith(i.href))?.name || 'Dashboard'}
          </div>
          <div className="md:hidden font-bold text-blue-600 flex items-center gap-2">
            <Building2 size={20} /> BMS
          </div>
          
          <div className="flex items-center space-x-4">
            <button className="flex items-center gap-2 bg-white border border-gray-200 px-3 py-1.5 rounded-lg text-sm font-medium text-gray-600 shadow-sm hover:bg-gray-50 transition-colors">
              <span className="w-4 h-4 rounded-full bg-gray-200 overflow-hidden flex items-center justify-center">
                🇬🇧
              </span>
              EN
            </button>
          </div>
        </header>
        
        <div className="flex-1 overflow-auto p-4 md:p-8">
          <div className="max-w-6xl mx-auto">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
