'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';
import Cookies from 'js-cookie';
import { Mail, Lock, ArrowRight, Building2 } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await api.post('/auth/login', { email, password });
      const { access_token } = response.data;
      
      Cookies.set('token', access_token, { expires: 1 });

      const payload = JSON.parse(atob(access_token.split('.')[1]));
      
      if (payload.roles && payload.roles.includes('CUSTOMER')) {
        router.push('/portal/orders');
      } else if (payload.roles && payload.roles.includes('SUPER_ADMIN')) {
        router.push('/admin/dashboard');
      } else {
        router.push('/dashboard');
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Login gagal. Periksa email dan password Anda.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Branding */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 overflow-hidden">
        {/* Decorative shapes */}
        <div className="absolute -top-20 -left-20 w-80 h-80 rounded-full bg-white/5 blur-sm"></div>
        <div className="absolute top-1/3 -right-16 w-64 h-64 rounded-full bg-white/5 blur-sm"></div>
        <div className="absolute bottom-20 left-20 w-40 h-40 rounded-full bg-white/10"></div>
        <div className="absolute -bottom-10 right-1/3 w-72 h-72 rounded-full bg-indigo-500/20 blur-sm"></div>

        <div className="relative z-10 flex flex-col justify-between p-12 w-full">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-white">
              <Building2 size={22} />
            </div>
            <div>
              <span className="text-white font-bold text-xl">SaaS Laundry</span>
              <p className="text-blue-200 text-xs font-medium tracking-wider uppercase">Enterprise System</p>
            </div>
          </div>

          <div className="space-y-6 max-w-md">
            <h1 className="text-4xl font-bold text-white leading-tight">
              Manage your laundry business with confidence.
            </h1>
            <p className="text-blue-200 text-lg leading-relaxed">
              Track orders, manage B2B invoicing, and monitor operations in real-time — all from a single, beautiful dashboard.
            </p>
            <div className="flex gap-6 pt-4">
              <div>
                <div className="text-3xl font-bold text-white">500+</div>
                <div className="text-blue-200 text-sm">Active Tenants</div>
              </div>
              <div className="w-px bg-blue-400/30"></div>
              <div>
                <div className="text-3xl font-bold text-white">1.2M</div>
                <div className="text-blue-200 text-sm">Orders Processed</div>
              </div>
              <div className="w-px bg-blue-400/30"></div>
              <div>
                <div className="text-3xl font-bold text-white">99.9%</div>
                <div className="text-blue-200 text-sm">Uptime</div>
              </div>
            </div>
          </div>

          <div className="text-blue-300 text-sm">
            &copy; 2026 SaaS Laundry. All rights reserved.
          </div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center bg-white p-8">
        <div className="w-full max-w-md animate-fade-in">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-3 mb-10">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white">
              <Building2 size={22} />
            </div>
            <span className="text-gray-900 font-bold text-xl">SaaS Laundry</span>
          </div>

          <div className="mb-10">
            <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Welcome back</h2>
            <p className="mt-2 text-gray-500">
              Sign in to your account to continue.
            </p>
          </div>

          <form className="space-y-5" onSubmit={handleLogin}>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Mail size={18} className="text-gray-400" />
                </div>
                <input
                  type="email"
                  required
                  className="block w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-gray-50 focus:bg-white placeholder-gray-400"
                  placeholder="you@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-sm font-semibold text-gray-700">Password</label>
                <button type="button" className="text-xs text-blue-600 hover:text-blue-700 font-medium">
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Lock size={18} className="text-gray-400" />
                </div>
                <input
                  type="password"
                  required
                  className="block w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-gray-50 focus:bg-white placeholder-gray-400"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            {error && (
              <div className="text-sm text-red-600 bg-red-50 p-3.5 rounded-xl border border-red-100 flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-red-100 flex-shrink-0 flex items-center justify-center text-red-500 text-xs font-bold">!</div>
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 border border-transparent rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 transition-all duration-200 shadow-sm shadow-blue-200 active:scale-[0.98]"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>
                  Sign In
                  <ArrowRight size={16} />
                </>
              )}
            </button>
          </form>

          <div className="mt-10 pt-6 border-t border-gray-100 text-center">
            <p className="text-sm text-gray-500">
              Don't have an account?{' '}
              <button className="text-blue-600 hover:text-blue-700 font-semibold">
                Contact Sales
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
