import Link from 'next/link';
import Image from 'next/image';
import { MapPin, Briefcase, DollarSign, Clock } from 'lucide-react';
import type { ListingWithProfile } from '@/types';

interface ListingCardProps {
  listing: ListingWithProfile;
}

export default function ListingCard({ listing }: ListingCardProps) {
  const profile = listing.profiles;

  return (
    <div className="card hover:shadow-md transition-shadow duration-200">
      <div className="p-6">
        <div className="flex items-start gap-4">
          {/* Avatar */}
          <div className="flex-shrink-0">
            {profile?.photo_url ? (
              <Image
                src={profile.photo_url}
                alt={profile.name || 'Profile'}
                width={56}
                height={56}
                className="w-14 h-14 rounded-xl object-cover"
              />
            ) : (
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-400 to-indigo-600 flex items-center justify-center">
                <span className="text-white text-xl font-bold">
                  {(profile?.name || 'U').charAt(0).toUpperCase()}
                </span>
              </div>
            )}
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 truncate">{listing.title}</h3>
                <p className="text-sm text-blue-600 font-medium">{profile?.name || 'Anonymous'}</p>
              </div>
              {listing.employment_type && (
                <span className="flex-shrink-0 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                  {listing.employment_type}
                </span>
              )}
            </div>

            {profile?.bio && (
              <p className="text-sm text-gray-500 mt-1.5 line-clamp-2">{profile.bio}</p>
            )}

            <div className="flex flex-wrap gap-3 mt-3">
              {listing.location && (
                <span className="flex items-center gap-1 text-xs text-gray-500">
                  <MapPin className="w-3.5 h-3.5" />
                  {listing.location}
                </span>
              )}
              {listing.salary_range && (
                <span className="flex items-center gap-1 text-xs text-gray-500">
                  <DollarSign className="w-3.5 h-3.5" />
                  {listing.salary_range}
                </span>
              )}
              <span className="flex items-center gap-1 text-xs text-gray-500">
                <Clock className="w-3.5 h-3.5" />
                {new Date(listing.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
              </span>
            </div>

            <div className="mt-4">
              <Link
                href={`/listings/${listing.id}`}
                className="btn-primary text-sm py-1.5"
              >
                View Details
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
