'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Save } from 'lucide-react';
import Navbar from '@/components/Navbar';
import AlertMessage from '@/components/AlertMessage';
import LoadingSpinner from '@/components/LoadingSpinner';
import { createClient } from '@/lib/supabase/client';

const EMPLOYMENT_TYPES = ['Full-time', 'Part-time', 'Contract', 'Freelance', 'Internship'];

export default function EditListingPage() {
  const params = useParams();
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [salaryRange, setSalaryRange] = useState('');
  const [employmentType, setEmploymentType] = useState('');
  const [pageLoading, setPageLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const supabase = createClient();

  useEffect(() => {
    async function fetchListing() {
      if (!supabase) {
        setError('Supabase is not configured.');
        setPageLoading(false);
        return;
      }
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        router.push('/login');
        return;
      }

      const id = params?.id as string;
      const { data, error: fetchError } = await supabase
        .from('listings')
        .select('*')
        .eq('id', id)
        .eq('user_id', user.id)
        .single();

      if (fetchError || !data) {
        setError('Listing not found or you do not have permission to edit it.');
      } else {
        setTitle(data.title || '');
        setDescription(data.description || '');
        setLocation(data.location || '');
        setSalaryRange(data.salary_range || '');
        setEmploymentType(data.employment_type || '');
      }
      setPageLoading(false);
    }
    fetchListing();
  }, [params?.id]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!supabase) return;
    if (!title.trim() || !description.trim()) {
      setError('Title and description are required.');
      return;
    }
    setSaving(true);
    setError('');

    const id = params?.id as string;
    const { error: updateError } = await supabase
      .from('listings')
      .update({
        title: title.trim(),
        description: description.trim(),
        location: location.trim() || null,
        salary_range: salaryRange.trim() || null,
        employment_type: employmentType || null,
        updated_at: new Date().toISOString(),
      })
      .eq('id', id);

    if (updateError) {
      setError(updateError.message);
    } else {
      setSuccess('Listing updated successfully!');
      setTimeout(() => {
        router.push('/dashboard');
      }, 1200);
    }
    setSaving(false);
  }

  if (pageLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex justify-center items-center py-32">
          <LoadingSpinner size="lg" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link href="/dashboard" className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-700 mb-6 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </Link>

        <div className="card p-8">
          <div className="flex items-center gap-2 mb-6">
            <Save className="w-5 h-5 text-blue-600" />
            <h1 className="text-xl font-bold text-gray-900">Edit Listing</h1>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {error && <AlertMessage type="error" message={error} />}
            {success && <AlertMessage type="success" message={success} />}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Job Title <span className="text-red-500">*</span></label>
              <input
                type="text"
                required
                value={title}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTitle(e.target.value)}
                className="input-field"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Description <span className="text-red-500">*</span></label>
              <textarea
                required
                value={description}
                onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setDescription(e.target.value)}
                className="input-field min-h-32 resize-y"
                rows={6}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Location</label>
                <input
                  type="text"
                  value={location}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setLocation(e.target.value)}
                  className="input-field"
                  placeholder="e.g. Remote, New York"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Salary Range</label>
                <input
                  type="text"
                  value={salaryRange}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSalaryRange(e.target.value)}
                  className="input-field"
                  placeholder="e.g. $80k-$120k"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Employment Type</label>
              <select
                value={employmentType}
                onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setEmploymentType(e.target.value)}
                className="input-field"
              >
                <option value="">Select type...</option>
                {EMPLOYMENT_TYPES.map((type) => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>

            <div className="flex gap-3 pt-2">
              <button type="submit" disabled={saving} className="btn-primary flex-1 py-2.5">
                {saving ? 'Saving...' : 'Save Changes'}
              </button>
              <Link href="/dashboard" className="btn-secondary flex-1 py-2.5 text-center">
                Cancel
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
