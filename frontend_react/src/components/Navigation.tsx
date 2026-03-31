// src/components/Navigation.tsx
"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Beaker, Target, MessageSquare, Menu, Activity } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Navigation() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState<{ email: string, name: string } | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, [pathname]);

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } finally {
      localStorage.removeItem('user');
      setUser(null);
      window.location.href = '/login';
    }
  };

  const navItems = [
    { name: 'Deep Analytics', href: '/', icon: Beaker },
    { name: 'Predictive Interface', href: '/predict', icon: Target },
    { name: 'Synapse Advisor', href: '/advisor', icon: MessageSquare },
    { name: 'Model Architecture', href: '/models', icon: Activity },
  ];

  return (
    <nav className="bg-[#161b22] border-b border-[#30363d] sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2">
            <span className="text-2xl">🔭</span>
            <span className="font-bold text-lg hidden sm:block bg-clip-text text-transparent bg-gradient-to-r from-[#58a6ff] to-[#a371f7]">
              Student Matrix AI
            </span>
          </div>

          <div className="hidden md:flex space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-colors ${
                    isActive
                      ? 'bg-[#21262d] text-[#58a6ff] font-medium'
                      : 'text-[#8b949e] hover:bg-[#21262d] hover:text-[#c9d1d9]'
                  }`}
                >
                  <Icon size={18} />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </div>

          <div className="hidden md:flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-4">
                <span className="text-sm text-gray-400">{user.name || user.email}</span>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 text-sm text-gray-300 bg-[#21262d] rounded-md hover:bg-[#30363d] transition-colors"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Link href="/login" className="px-4 py-2 text-sm text-gray-300 hover:text-white transition-colors">
                  Sign In
                </Link>
                <Link href="/register" className="px-4 py-2 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-500 transition-colors">
                  Register
                </Link>
              </div>
            )}
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-[#8b949e] hover:text-white p-2"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-md transition-colors ${
                    isActive
                      ? 'bg-[#21262d] text-[#58a6ff] font-medium'
                      : 'text-[#8b949e] hover:bg-[#21262d] hover:text-[#c9d1d9]'
                  }`}
                >
                  <Icon size={20} />
                  <span>{item.name}</span>
                </Link>
              );
            })}
            
            <div className="pt-4 mt-2 border-t border-[#30363d]">
              {user ? (
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-3 text-[#f85149] hover:bg-[#21262d] rounded-md transition-colors"
                >
                  Logout ({user.name || user.email})
                </button>
              ) : (
                <div className="flex flex-col space-y-2">
                  <Link href="/login" className="px-4 py-3 text-[#c9d1d9] hover:bg-[#21262d] rounded-md transition-colors">
                    Sign In
                  </Link>
                  <Link href="/register" className="px-4 py-3 bg-blue-600 text-white font-medium text-center rounded-md transition-colors hover:bg-blue-500">
                    Register
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
