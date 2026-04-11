export type ItemType = "restaurant" | "activity" | "attraction" | "cafe";

export type SearchItem = {
  id: string;
  name: string;
  city: string;
  type: ItemType;
  categories: string[];
  tags: string[];
  description?: string;
  latitude?: number;
  longitude?: number;
  googleUrl?: string;
  rating?: number;
};

export type UserLocation = {
  lat: number;
  lng: number;
};

export type SearchIntent = {
  rawQuery: string;
  normalizedQuery: string;
  city?: string;
  isRestaurantSearch: boolean;
  isActivitySearch: boolean;
  freeText: string[];
};

const KNOWN_CITIES = [
  "stockholm",
  "göteborg",
  "goteborg",
  "gothenburg",
  "malmö",
  "malmo",
  "uppsala",
  "åre",
  "are",
  "lund",
  "visby",
  "helsingborg",
  "örebro",
  "orebro",
  "umeå",
  "umea",
  "kiruna",
  "västerås",
  "vasteras",
  "linköping",
  "linkoping",
  "norrköping",
  "norrkoping",
  "jönköping",
  "jonkoping",
  "gävle",
  "gavle",
  "växjö",
  "vaxjo",
  "halmstad",
  "kalmar",
  "karlstad",
  "sundsvall",
  "luleå",
  "lulea",
  "östersund",
  "ostersund",
  "falun",
  "eskilstuna",
  "trollhättan",
  "trollhattan",
  "skellefteå",
  "skelleftea",
  "borås",
  "boras",
  "sigtuna",
  "ystad",
  "mora",
];

const RESTAURANT_TERMS = [
  "lunch",
  "dinner",
  "brunch",
  "breakfast",
  "restaurant",
  "food",
  "eat",
  "cafe",
  "café",
  "coffee",
  "fika",
  "bar",
  "pub",
  "drinks",
];

const ACTIVITY_TERMS = [
  "museum",
  "spa",
  "hiking",
  "nature",
  "kids",
  "family",
  "nightlife",
  "shopping",
  "adventure",
  "ski",
  "beach",
  "wellness",
  "outdoor",
  "activity",
  "activities",
  "sightseeing",
  "culture",
  "history",
  "park",
  "swim",
  "sauna",
];

export function parseSearchIntent(query: string): SearchIntent {
  const normalizedQuery = query.trim().toLowerCase();
  const tokens = normalizedQuery.split(/\s+/).filter(Boolean);

  const city = tokens.find((token) => KNOWN_CITIES.includes(token));

  const isRestaurantSearch = tokens.some((token) =>
    RESTAURANT_TERMS.includes(token)
  );

  const isActivitySearch = tokens.some((token) =>
    ACTIVITY_TERMS.includes(token)
  );

  const freeText = tokens.filter(
    (token) =>
      token !== city &&
      !RESTAURANT_TERMS.includes(token) &&
      !ACTIVITY_TERMS.includes(token)
  );

  return {
    rawQuery: query,
    normalizedQuery,
    city,
    isRestaurantSearch,
    isActivitySearch,
    freeText,
  };
}

function toRad(value: number): number {
  return (value * Math.PI) / 180;
}

export function calculateDistanceKm(
  from: UserLocation,
  to: { latitude?: number; longitude?: number }
): number | null {
  if (to.latitude == null || to.longitude == null) return null;

  const R = 6371;
  const dLat = toRad(to.latitude - from.lat);
  const dLng = toRad(to.longitude - from.lng);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(from.lat)) *
      Math.cos(toRad(to.latitude)) *
      Math.sin(dLng / 2) ** 2;

  return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function matchesText(item: SearchItem, terms: string[]) {
  if (terms.length === 0) return true;

  const haystack = [
    item.name,
    item.city,
    item.description ?? "",
    item.type,
    ...item.categories,
    ...item.tags,
  ]
    .join(" ")
    .toLowerCase();

  return terms.every((term) => haystack.includes(term));
}

/**
 * Rules:
 * 1. If a city is typed, only show suggestions within that city.
 * 2. If it's an activity search, only show activity/attraction within 10 km.
 * 3. If it's a restaurant search, show restaurant/cafe within the selected city.
 * 4. If no city is given, return no suggestions.
 */
export function getSearchSuggestions(
  items: SearchItem[],
  query: string,
  userLocation?: UserLocation
): (SearchItem & { distanceKm: number | null })[] {
  const intent = parseSearchIntent(query);

  // No city = no results
  if (!intent.city) return [];

  // Filter to only items in the specified city
  const cityItems = items.filter(
    (item) => item.city.toLowerCase() === intent.city
  );

  let filtered = cityItems;

  if (intent.isRestaurantSearch) {
    // Restaurant search: only restaurants and cafes in the city
    filtered = filtered.filter(
      (item) => item.type === "restaurant" || item.type === "cafe"
    );
  } else if (intent.isActivitySearch) {
    // Activity search: only activities and attractions
    filtered = filtered.filter(
      (item) => item.type === "activity" || item.type === "attraction"
    );

    // Filter to within 10 km if user location is available
    if (userLocation) {
      filtered = filtered.filter((item) => {
        const distance = calculateDistanceKm(userLocation, item);
        return distance != null && distance <= 10;
      });
    }
  }

  // Apply free text matching
  filtered = filtered.filter((item) => matchesText(item, intent.freeText));

  // Add distance and sort by distance
  return filtered
    .map((item) => ({
      ...item,
      distanceKm: userLocation ? calculateDistanceKm(userLocation, item) : null,
    }))
    .sort((a, b) => {
      const aDistance = a.distanceKm ?? Number.MAX_SAFE_INTEGER;
      const bDistance = b.distanceKm ?? Number.MAX_SAFE_INTEGER;
      return aDistance - bDistance;
    });
}
