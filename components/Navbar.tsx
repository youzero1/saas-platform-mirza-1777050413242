'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Briefcase, Menu, X, User, LogOut, LayoutDashboard } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    if (!supabase) {
      setLoading(false);
      return;
    }
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user);
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  async function handleSignOut() {
    if (!supabase) return;
    await supabase.auth.signOut();
    router.push('/');
    router.refresh();
  }

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <Briefcase className="w-7 h-7 text-blue-600" />
            <span className="text-xl font-bold text-gray-900">JobBoard</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-4">
            <Link href="/listings" className="text-gray-600 hover:text-gray-900 font-medium transition-colors">
              Browse Jobs
            </Link>
            {!loading && (
              <>
                {user ? (
                  <div className="flex items-center gap-3">
                    <Link href="/dashboard" className="flex items-center gap-1.5 text-gray-600 hover:text-gray-900 font-medium transition-colors">
                      <LayoutDashboard className="w-4 h-4" />
                      Dashboard
                    </Link>
                    <Link href="/profile" className="flex items-center gap-1.5 text-gray-600 hover:text-gray-900 font-medium transition-colors">
                      <User className="w-4 h-4" />
                      Profile
                    </Link>
                    <button onClick={handleSignOut} className="flex items-center gap-1.5 btn-secondary text-sm">
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-3">
                    <Link href="/login" className="btn-secondary text-sm">Log In</Link>
                    <Link href="/signup" className="btn-primary text-sm">Sign Up</Link>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button className="md:hidden p-2 text-gray-600" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 px-4 py-4 space-y-3">
          <Link href="/listings" className="block text-gray-700 font-medium py-1" onClick={() => setMobileOpen(false)}>Browse Jobs</Link>
          {user ? (
            <>
              <Link href="/dashboard" className="block text-gray-700 font-medium py-1" onClick={() => setMobileOpen(false)}>Dashboard</Link>
              <Link href="/profile" className="block text-gray-700 font-medium py-1" onClick={() => setMobileOpen(false)}>Profile</Link>
              <button onClick={() => { handleSignOut(); setMobileOpen(false); }} className="block text-red-600 font-medium py-1">Sign Out</button>
            </>
          ) : (
            <>
              <Link href="/login" className="block text-gray-700 font-medium py-1" onClick={() => setMobileOpen(false)}>Log In</Link>
              <Link href="/signup" className="block text-gray-700 font-medium py-1" onClick={() => setMobileOpen(false)}>Sign Up</Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
