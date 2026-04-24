import Link from 'next/link';
import { Briefcase, Search, Users, ArrowRight, CheckCircle } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Nav */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <Briefcase className="w-7 h-7 text-blue-600" />
              <span className="text-xl font-bold text-gray-900">JobBoard</span>
            </div>
            <div className="flex items-center gap-3">
              <Link href="/listings" className="text-gray-600 hover:text-gray-900 font-medium transition-colors">
                Browse Jobs
              </Link>
              <Link href="/login" className="btn-secondary text-sm">
                Log In
              </Link>
              <Link href="/signup" className="btn-primary text-sm">
                Sign Up
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-1.5 rounded-full text-sm font-medium mb-6">
            <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>
            New listings added daily
          </div>
          <h1 className="text-5xl sm:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
            Find Your Next
            <span className="text-blue-600 block">Opportunity</span>
          </h1>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto mb-10">
            Browse hundreds of job listings posted by professionals. Create your profile and start applying today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/listings" className="btn-primary text-base px-8 py-3">
              <Search className="w-5 h-5 mr-2" />
              Browse Listings
            </Link>
            <Link href="/signup" className="btn-secondary text-base px-8 py-3">
              Post a Job
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="card p-6 text-center">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Briefcase className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Post Your Listing</h3>
            <p className="text-gray-500 text-sm">Create a professional job listing with your details and get discovered by top candidates.</p>
          </div>
          <div className="card p-6 text-center">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Search className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Search & Filter</h3>
            <p className="text-gray-500 text-sm">Quickly find the right job with our keyword search across all listings.</p>
          </div>
          <div className="card p-6 text-center">
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Users className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Manage Listings</h3>
            <p className="text-gray-500 text-sm">Edit, update, or remove your listings anytime from your personal dashboard.</p>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-10 text-white">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-4">Everything you need to hire</h2>
              <p className="text-blue-100 mb-6">Our platform gives you all the tools to post, manage, and find jobs efficiently.</p>
              <ul className="space-y-3">
                {['Free to get started', 'Easy listing management', 'Public profile pages', 'Keyword search', 'Mobile friendly'].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-blue-300 flex-shrink-0" />
                    <span className="text-blue-50">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-4">
              <Link href="/signup" className="bg-white text-blue-600 font-semibold px-8 py-3 rounded-lg hover:bg-blue-50 transition-colors text-center">
                Get Started Free
              </Link>
              <Link href="/listings" className="border border-blue-400 text-white font-semibold px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors text-center">
                Browse Listings
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-blue-600" />
              <span className="font-semibold text-gray-800">JobBoard</span>
            </div>
            <p className="text-sm text-gray-500">© 2024 JobBoard. All rights reserved.</p>
            <div className="flex gap-4">
              <Link href="/listings" className="text-sm text-gray-500 hover:text-gray-700">Browse</Link>
              <Link href="/login" className="text-sm text-gray-500 hover:text-gray-700">Login</Link>
              <Link href="/signup" className="text-sm text-gray-500 hover:text-gray-700">Sign Up</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
