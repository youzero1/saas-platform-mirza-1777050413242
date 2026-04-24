export interface Profile {
  id: string;
  user_id: string;
  name: string;
  bio: string | null;
  photo_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface Listing {
  id: string;
  user_id: string;
  title: string;
  description: string;
  location: string | null;
  salary_range: string | null;
  employment_type: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  profiles?: Profile;
}

export interface ListingWithProfile extends Listing {
  profiles: Profile;
}
