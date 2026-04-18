export type UserRole = 'guest' | 'user' | 'admin' | 'superadmin';
export type UserTier = 'standard' | 'vip' | 'business';

export type ListingStatus =
  | 'Draft'
  | 'Pending'
  | 'Published'
  | 'Rejected'
  | 'Suspended'
  | 'Expired';

export type PromotionSource = 'stripe' | 'free';

export type Promotion = {
  active: boolean;
  plan: 'basic' | 'pro' | 'spotlight' | null;
  planDays: number;
  startedAt: string | null;
  endsAt: string | null;
  source: PromotionSource | null;
};

export type Contact = {
  phone: string;
  email: string;
  social: string[];
};

export type PriceRange = {
  start: number;
  end: number;
  unit: 'per-event' | 'per-hour' | 'custom';
};

export type Artist = {
  id: string;
  ownerId: string;
  name: string;
  category: string;
  subCategory: string;
  description: string;
  location: string;
  genres: string[];
  extraServices: string[];
  contact: Contact;
  price: PriceRange;
  mainImageUrl: string;
  gallery: string[];
  thumbnails: string[];
  responsiveImages: Record<string, string>;
  status: ListingStatus;
  views: number;
  phoneViews: number;
  promotion: Promotion;
  expiresAt: string | null;
  isFavorite?: boolean;
  createdAt: string;
  updatedAt: string;
};

export type User = {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  tier: UserTier;
  favoriteIds: string[];
  emailVerified: boolean;
  phoneVerified: boolean;
  freePromotionsUsed: number;
  freePromotionsTotal: number;
  listingsLimitUsed: number;
  listingsLimitTotal: number;
};

export type ListingReportPayload = {
  listingId: string;
  reason: string;
  message: string;
};
