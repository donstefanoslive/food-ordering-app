import type { Artist } from '../types';

export type Filters = {
  keyword?: string;
  category?: string;
  subCategory?: string;
  location?: string;
  priceMax?: number;
  genres?: string[];
  extraServices?: string[];
};

const contains = (source: string, query?: string) =>
  !query || source.toLowerCase().includes(query.toLowerCase());

export function filterArtists(artists: Artist[], filters: Filters): Artist[] {
  return artists.filter((artist) => {
    const inKeyword =
      contains(artist.name, filters.keyword) || contains(artist.description, filters.keyword);
    const inCategory = !filters.category || artist.category === filters.category;
    const inSubCategory = !filters.subCategory || artist.subCategory === filters.subCategory;
    const inLocation = contains(artist.location, filters.location);
    const inPrice = !filters.priceMax || artist.price.start <= filters.priceMax;
    const inGenres =
      !filters.genres?.length || filters.genres.every((genre) => artist.genres.includes(genre));
    const inExtras =
      !filters.extraServices?.length ||
      filters.extraServices.every((service) => artist.extraServices.includes(service));

    return inKeyword && inCategory && inSubCategory && inLocation && inPrice && inGenres && inExtras;
  });
}
