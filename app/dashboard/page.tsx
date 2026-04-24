'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Plus, Briefcase, Edit2, Trash2, Eye, EyeOff, LayoutDashboard } from 'lucide-react';
import Navbar from '@/components/Navbar';
import LoadingSpinner from '@/components/LoadingSpinner';
import AlertMessage from '@/components/AlertMessage';
import { createClient } from '@/lib/supabase/client';
import type { Listing } from '@/types';

export default function DashboardPage() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [togglingId, setTogglingId] = useState<string | null>(null);
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    async function init() {
      if (!supabase) {
        setError('Supabase is not configured.');
        setLoading(false);
        return;
      }
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        router.push('/login');
        return;
      }
      fetchListings(user.id);
    }
    init();
  }, []);

  async function fetchListings(userId: string) {
    if (!supabase) return;
    const { data, error: fetchError } = await supabase
      .from('listings')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (fetchError) {
      setError(fetchError.message);
    } else {
      setListings(data || []);
    }
    setLoading(false);
  }

  async function toggleActive(listing: Listing) {
    if (!supabase) return;
    setTogglingId(listing.id);
    const { error: updateError } = await supabase
      .from('listings')
      .update({ is_active: !listing.is_active })
      .eq('id', listing.id);

    if (updateError) {
      setError(updateError.message);
    } else {
      setListings((prev) =>
        prev.map((l) => l.id === listing.id ? { ...l, is_active: !l.is_active } : l)
      );
      setSuccess(`Listing ${!listing.is_active ? 'activated' : 'deactivated'} successfully.`);
      setTimeout(() => setSuccess(''), 3000);
    }
    setTogglingId(null);
  }

  async function deleteListing(id: string) {
    if (!supabase) return;
    if (!confirm('Are you sure you want to delete this listing?')) return;
    setDeletingId(id);
    const { error: deleteError } = await supabase
      .from('listings')
      .delete()
      .eq('id', id);

    if (deleteError) {
      setError(deleteError.message);
    } else {
      setListings((prev) => prev.filter((l) => l.id !== id));
      setSuccess('Listing deleted successfully.');
      setTimeout(() => setSuccess(''), 3000);
    }
    setDeletingId(null);
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <LayoutDashboard className="w-7 h-7 text-blue-600" />
            <div>
              <h1 className="text-2xl font-bold text-gray-900">My Dashboard</h1>
              <p className="text-gray-500 text-sm">Manage your job listings</p>
            </div>
          </div>
          <Link href="/dashboard/listings/new" className="btn-primary">
            <Plus className="w-4 h-4 mr-1.5" />
            New Listing
          </Link>
        </div>

        {error && (
          <div className="mb-6">
            <AlertMessage type="error" message={error} />
          </div>
        )}
        {success && (
          <div className="mb-6">
            <AlertMessage type="success" message={success} />
          </div>
        )}

        {loading ? (
          <div className="py-20">
            <LoadingSpinner size="lg" />
          </div>
        ) : listings.length === 0 ? (
          <div className="card p-12 text-center">
            <Briefcase className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-1">No listings yet</h3>
            <p className="text-gray-500 mb-6">Create your first job listing to get started.</p>
            <Link href="/dashboard/listings/new" className="btn-primary">
              <Plus className="w-4 h-4 mr-1.5" />
              Create Listing
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {listings.map((listing) => (
              <div key={listing.id} className="card p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-semibold text-gray-900">{listing.title}</h3>
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                        listing.is_active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'
                      }`}>
                        {listing.is_active ? 'Active' : 'Inactive'}
                      </span>
                      {listing.employment_type && (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
                          {listing.employment_type}
                        </span>
                      )}
                    </div>
                    {listing.location && (
                      <p className="text-sm text-gray-500 mt-1">{listing.location}</p>
                    )}
                    <p className="text-sm text-gray-400 mt-1">
                      Posted {new Date(listing.created_at).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <Link
                      href={`/listings/${listing.id}`}
                      className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      title="View"
                    >
                      <Eye className="w-4 h-4" />
                    </Link>
                    <button
                      onClick={() => toggleActive(listing)}
                      disabled={togglingId === listing.id}
                      className="p-2 text-gray-400 hover:text-yellow-600 hover:bg-yellow-50 rounded-lg transition-colors"
                      title={listing.is_active ? 'Deactivate' : 'Activate'}
                    >
                      {listing.is_active ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                    <Link
                      href={`/dashboard/listings/${listing.id}/edit`}
                      className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      title="Edit"
                    >
                      <Edit2 className="w-4 h-4" />
                    </Link>
                    <button
                      onClick={() => deleteListing(listing.id)}
                      disabled={deletingId === listing.id}
                      className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
