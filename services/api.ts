import type { Artist, ListingReportPayload } from '../types';
import { http } from './http';

export const usersService = {
  getFavoriteIds: () => http<string[]>('/users/me/favorites')
};

export async function getArtists(isLoggedIn: boolean): Promise<Artist[]> {
  const publicListings = await http<Artist[]>('/listings/public');
  if (!isLoggedIn) return publicListings;

  const [mine, favoriteIds] = await Promise.all([
    http<Artist[]>('/listings/mine'),
    usersService.getFavoriteIds()
  ]);

  const map = new Map<string, Artist>();
  [...publicListings, ...mine].forEach((item) => map.set(item.id, item));

  return [...map.values()].map((listing) => ({
    ...listing,
    isFavorite: favoriteIds.includes(listing.id)
  }));
}

export function createListing(payload: Partial<Artist>) {
  return http<Artist>('/listings', { method: 'POST', body: JSON.stringify(payload) });
}

export function updateListing(id: string, payload: Partial<Artist>) {
  return http<Artist>(`/listings/${id}`, { method: 'PATCH', body: JSON.stringify(payload) });
}

export function deleteListing(id: string) {
  return http<{ ok: true }>(`/listings/${id}`, { method: 'DELETE' });
}

export function toggleFavorite(id: string) {
  return http<{ favorite: boolean }>(`/listings/${id}/favorite`, { method: 'POST' });
}

export function submitListingReport(payload: ListingReportPayload) {
  if (!payload.listingId || !payload.reason || !payload.message) {
    throw new Error('Listing report payload invalid');
  }

  return http('/actions', {
    method: 'POST',
    body: JSON.stringify({ action: 'publicListingReportCreate', payload })
  });
}

export function createCheckoutSession(planKey: string, listingId: string) {
  return http<{ url: string }>('/payments/checkout-session', {
    method: 'POST',
    body: JSON.stringify({ planKey, listingId })
  });
}

export function activateFreePromo(listingId: string) {
  return http(`/listings/${listingId}/free-promo`, { method: 'POST' });
}
