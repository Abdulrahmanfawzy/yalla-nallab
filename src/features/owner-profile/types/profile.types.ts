export interface OwnerProfileResponse {
  success: boolean;
  message: string;
  code: string;
  status: number;
  data: {
    owner: OwnerProfile;
  };
  meta: null;
}

export interface OwnerProfile {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  status: string;
  joined_at: string;
  email_verified_at: string | null;
  phone_verified_at: string | null;
  avatar_url: string | null;
  cover_url: string | null;
  bio: string | null;
  address_line: string | null;
  location: {
    city_id: number;
    city: string;
    governorate: string;
  } | null;
}

export interface UpdateOwnerProfilePayload {
  name: string
  username: string
  bio: string | null
  address_line: string
  area_id: number
}