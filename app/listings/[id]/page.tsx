'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Briefcase, DollarSign, Clock, ArrowLeft, User } from 'lucide-react';
import Navbar from '@/components/Navbar';
import LoadingSpinner from '@/components/LoadingSpinner';
import AlertMessage from '@/components/AlertMessage';
import { createClient } from '@/lib/supabase/client';
import type { ListingWithProfile } from '@/types';

export default function ListingDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [listing, setListing] = useState<ListingWithProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const supabase = createClient();

  useEffect(() => {
    async function fetchListing() {
      if (!supabase) {
        setError('Supabase is not configured.');
        setLoading(false);
        return;
      }
      const id = params?.id as string;
      if (!id) {
        router.push('/listings');
        return;
      }

      const { data, error: fetchError } = await supabase
        .from('listings')
        .select('*, profiles(*)')
        .eq('id', id)
        .single();

      if (fetchError || !data) {
        setError('Listing not found.');
      } else {
        setListing(data as ListingWithProfile);
      }
      setLoading(false);
    }
    fetchListing();
  }, [params?.id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex justify-center items-center py-32">
          <LoadingSpinner size="lg" />
        </div>
      </div>
    );
  }

  if (error || !listing) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="max-w-3xl mx-auto px-4 py-12">
          <AlertMessage type="error" message={error || 'Listing not found.'} />
          <Link href="/listings" className="inline-flex items-center gap-2 mt-4 text-blue-600 hover:underline">
            <ArrowLeft className="w-4 h-4" /> Back to listings
          </Link>
        </div>
      </div>
    );
  }

  const profile = listing.profiles;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link href="/listings" className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-700 mb-6 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to listings
        </Link>

        <div className="card overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6 text-white">
            <div className="flex items-center gap-4">
              {profile?.photo_url ? (
                <Image
                  src={profile.photo_url}
                  alt={profile.name || 'Profile'}
                  width={72}
                  height={72}
                  className="w-18 h-18 rounded-xl object-cover border-2 border-white/30"
                />
              ) : (
                <div className="w-16 h-16 rounded-xl bg-white/20 flex items-center justify-center border-2 border-white/30">
                  <User className="w-8 h-8 text-white" />
                </div>
              )}
              <div>
                <h1 className="text-2xl font-bold">{listing.title}</h1>
                <p className="text-blue-100 font-medium mt-0.5">{profile?.name || 'Anonymous'}</p>
                {listing.employment_type && (
                  <span className="inline-flex items-center mt-2 px-3 py-0.5 rounded-full text-xs font-medium bg-white/20 text-white">
                    <Briefcase className="w-3 h-3 mr-1" />
                    {listing.employment_type}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Details */}
          <div className="p-6">
            {/* Meta */}
            <div className="flex flex-wrap gap-4 mb-6 pb-6 border-b border-gray-100">
              {listing.location && (
                <div className="flex items-center gap-1.5 text-gray-600">
                  <MapPin className="w-4 h-4 text-gray-400" />
                  <span className="text-sm">{listing.location}</span>
                </div>
              )}
              {listing.salary_range && (
                <div className="flex items-center gap-1.5 text-gray-600">
                  <DollarSign className="w-4 h-4 text-gray-400" />
                  <span className="text-sm">{listing.salary_range}</span>
                </div>
              )}
              <div className="flex items-center gap-1.5 text-gray-600">
                <Clock className="w-4 h-4 text-gray-400" />
                <span className="text-sm">
                  Posted {new Date(listing.created_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                </span>
              </div>
            </div>

            {/* Description */}
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-3">Job Description</h2>
              <div className="text-gray-600 leading-relaxed whitespace-pre-wrap">{listing.description}</div>
            </div>

            {/* About poster */}
            {profile && (
              <div className="bg-gray-50 rounded-xl p-5">
                <h2 className="text-sm font-semibold text-gray-900 mb-3">About the Poster</h2>
                <div className="flex items-start gap-3">
                  {profile.photo_url ? (
                    <Image
                      src={profile.photo_url}
                      alt={profile.name || 'Profile'}
                      width={44}
                      height={44}
                      className="w-11 h-11 rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-11 h-11 rounded-full bg-gradient-to-br from-blue-400 to-indigo-600 flex items-center justify-center">
                      <span className="text-white font-bold">{(profile.name || 'U').charAt(0)}</span>
                    </div>
                  )}
                  <div>
                    <p className="font-medium text-gray-900">{profile.name}</p>
                    {profile.bio && <p className="text-sm text-gray-500 mt-0.5">{profile.bio}</p>}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
