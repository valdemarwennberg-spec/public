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
};

export type UserLocation = {
  lat: number;
  lng: number;
};

export type SearchIntent = {
  rawQuery: string;
  normalizedQuery: string;
  city?: string;
  mealIntent?: "breakfast" | "lunch" | "brunch" | "dinner" | "coffee";
  typeIntent?: ItemType[];
  activityTags: string[];
  freeText: string[];
};

const KNOWN_CITIES = [
  "stockholm",
  "göteborg",
  "goteborg",
  "malmö",
  "malmo",
  "uppsala",
  "åre",
  "are",
  "visby",
  "lund",
  "helsingborg",
  "kiruna",
  "örebro",
  "orebro",
  "umeå",
  "umea",
];

const RESTAURANT_KEYWORDS = [
  "restaurant",
  "food",
  "eat",
  "lunch",
  "dinner",
  "brunch",
  "breakfast",
  "café",
  "cafe",
  "coffee",
  "bar",
];

const ACTIVITY_KEYWORDS = [
  "museum",
  "spa",
  "hiking",
  "nature",
  "kids",
  "family",
  "nightlife",
  "shopping",
  "adventure",
  "beach",
  "ski",
  "wellness",
  "outdoor",
];

export function parseSearchIntent(query: string): SearchIntent {
  const normalizedQuery = query.trim().toLowerCase();
  const tokens = normalizedQuery.split(/\s+/).filter(Boolean);

  const detectedCity = tokens.find((t) => KNOWN_CITIES.includes(t));

  let mealIntent: SearchIntent["mealIntent"];
  if (tokens.includes("breakfast")) mealIntent = "breakfast";
  else if (tokens.includes("lunch")) mealIntent = "lunch";
  else if (tokens.includes("brunch")) mealIntent = "brunch";
  else if (tokens.includes("dinner")) mealIntent = "dinner";
  else if (tokens.includes("coffee") || tokens.includes("café") || tokens.includes("cafe")) {
    mealIntent = "coffee";
  }

  const hasRestaurantIntent = tokens.some((t) => RESTAURANT_KEYWORDS.includes(t));
  const matchedActivityTags = tokens.filter((t) => ACTIVITY_KEYWORDS.includes(t));

  let typeIntent: ItemType[] = [];

  if (hasRestaurantIntent || mealIntent) {
    typeIntent.push("restaurant", "cafe");
  }

  if (matchedActivityTags.length > 0) {
    typeIntent.push("activity", "attraction");
  }

  if (typeIntent.length === 0) {
    typeIntent = ["activity", "attraction", "restaurant", "cafe"];
  }

  const freeText = tokens.filter(
    (t) => t !== detectedCity && !RESTAURANT_KEYWORDS.includes(t) && !ACTIVITY_KEYWORDS.includes(t)
  );

  return {
    rawQuery: query,
    normalizedQuery,
    city: detectedCity,
    mealIntent,
    typeIntent: [...new Set(typeIntent)],
    activityTags: matchedActivityTags,
    freeText,
  };
}

function toRadians(value: number): number {
  return (value * Math.PI) / 180;
}

export function calculateDistanceKm(
  from: UserLocation,
  to: { latitude?: number; longitude?: number }
): number | null {
  if (to.latitude == null || to.longitude == null) return null;

  const earthRadiusKm = 6371;
  const dLat = toRadians(to.latitude - from.lat);
  const dLng = toRadians(to.longitude - from.lng);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRadians(from.lat)) *
      Math.cos(toRadians(to.latitude)) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return earthRadiusKm * c;
}

export function filterAndRankResults(
  items: SearchItem[],
  intent: SearchIntent,
  userLocation?: UserLocation
) {
  const q = intent.normalizedQuery;

  return items
    .map((item) => {
      let score = 0;

      const name = item.name.toLowerCase();
      const city = item.city.toLowerCase();
      const description = (item.description || "").toLowerCase();
      const categories = item.categories.map((c) => c.toLowerCase());
      const tags = item.tags.map((t) => t.toLowerCase());

      if (intent.city && city.includes(intent.city)) score += 60;

      if (intent.typeIntent.includes(item.type)) {
        if (
          (intent.mealIntent && (item.type === "restaurant" || item.type === "cafe")) ||
          (intent.activityTags.length > 0 && (item.type === "activity" || item.type === "attraction"))
        ) {
          score += 45;
        } else {
          score += 20;
        }
      }

      if (intent.mealIntent) {
        if (tags.includes(intent.mealIntent) || categories.includes(intent.mealIntent)) score += 40;
      }

      for (const tag of intent.activityTags) {
        if (tags.includes(tag) || categories.includes(tag)) score += 30;
        if (description.includes(tag) || name.includes(tag)) score += 15;
      }

      for (const term of intent.freeText) {
        if (name.includes(term)) score += 25;
        if (description.includes(term)) score += 10;
        if (tags.some((t) => t.includes(term))) score += 15;
        if (categories.some((c) => c.includes(term))) score += 15;
      }

      if (!intent.city && q) {
        if (name.includes(q)) score += 20;
        if (description.includes(q)) score += 10;
      }

      const distanceKm = userLocation ? calculateDistanceKm(userLocation, item) : null;

      if (distanceKm != null) {
        if (distanceKm < 2) score += 8;
        else if (distanceKm < 10) score += 5;
        else if (distanceKm < 30) score += 2;
      }

      return { item, score, distanceKm };
    })
    .filter((entry) => {
      if (!intent.rawQuery.trim()) return true;
      return entry.score > 0;
    })
    .sort((a, b) => b.score - a.score);
}