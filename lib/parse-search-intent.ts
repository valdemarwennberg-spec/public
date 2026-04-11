export type DiscoveryType =
  | "restaurant"
  | "cafe"
  | "bar"
  | "activity"
  | "attraction"
  | "nature"
  | "museum"
  | "viewpoint";

export type DiscoveryItem = {
  id: string;
  name: string;
  type: DiscoveryType;
  city: string;
  lat: number;
  lng: number;
  description: string;
  tags: string[];
  distanceKm?: number;
};

export type SearchIntent = {
  query: string;
  cityText?: string;
  mode: "mixed" | "food" | "activity";
  terms: string[];
};

const FOOD_TERMS = [
  "lunch",
  "dinner",
  "brunch",
  "breakfast",
  "restaurant",
  "restaurang",
  "food",
  "eat",
  "middag",
  "mat",
  "cafe",
  "café",
  "coffee",
  "fika",
  "bar",
];

const ACTIVITY_TERMS = [
  "activity",
  "activities",
  "aktivitet",
  "aktiviteter",
  "museum",
  "spa",
  "hiking",
  "hik­ing",
  "trail",
  "nature",
  "natur",
  "kids",
  "family",
  "familj",
  "viewpoint",
  "utsikt",
  "swim",
  "swimming",
  "bad",
  "beach",
  "park",
  "attraction",
  "attraktion",
  "gallery",
  "galleri",
];

export function parseSearchIntent(raw: string): SearchIntent {
  const query = raw.trim().toLowerCase();
  const terms = query.split(/\s+/).filter(Boolean);

  const hasFood = terms.some((t) => FOOD_TERMS.includes(t));
  const hasActivity = terms.some((t) => ACTIVITY_TERMS.includes(t));

  let mode: SearchIntent["mode"] = "mixed";
  if (hasFood && !hasActivity) mode = "food";
  if (hasActivity && !hasFood) mode = "activity";

  const nonIntentTerms = terms.filter(
    (t) => !FOOD_TERMS.includes(t) && !ACTIVITY_TERMS.includes(t)
  );

  const cityText = nonIntentTerms.length > 0 ? nonIntentTerms.join(" ") : undefined;

  return {
    query,
    cityText,
    mode,
    terms,
  };
}

export function haversineKm(
  a: { lat: number; lng: number },
  b: { lat: number; lng: number }
): number {
  const toRad = (v: number) => (v * Math.PI) / 180;
  const R = 6371;

  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);

  const aa =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a.lat)) *
      Math.cos(toRad(b.lat)) *
      Math.sin(dLng / 2) ** 2;

  return 2 * R * Math.atan2(Math.sqrt(aa), Math.sqrt(1 - aa));
}

export function shuffleArray<T>(items: T[], seed?: number): T[] {
  const arr = [...items];
  let s = seed ?? Date.now();

  const rand = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };

  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }

  return arr;
}

export function buildOverpassQuery(
  center: { lat: number; lng: number },
  mode: "mixed" | "food" | "activity",
  radiusMeters = 20000
): string {
  const { lat, lng } = center;

  const food = `
    node["amenity"~"restaurant|cafe|fast_food|bar|pub"](around:${radiusMeters},${lat},${lng});
    way["amenity"~"restaurant|cafe|fast_food|bar|pub"](around:${radiusMeters},${lat},${lng});
    relation["amenity"~"restaurant|cafe|fast_food|bar|pub"](around:${radiusMeters},${lat},${lng});
  `;

  const activity = `
    node["tourism"~"museum|gallery|attraction|viewpoint|zoo|theme_park|artwork"](around:${radiusMeters},${lat},${lng});
    way["tourism"~"museum|gallery|attraction|viewpoint|zoo|theme_park|artwork"](around:${radiusMeters},${lat},${lng});
    relation["tourism"~"museum|gallery|attraction|viewpoint|zoo|theme_park|artwork"](around:${radiusMeters},${lat},${lng});

    node["leisure"~"park|nature_reserve|water_park|playground|sports_centre|marina"](around:${radiusMeters},${lat},${lng});
    way["leisure"~"park|nature_reserve|water_park|playground|sports_centre|marina"](around:${radiusMeters},${lat},${lng});
    relation["leisure"~"park|nature_reserve|water_park|playground|sports_centre|marina"](around:${radiusMeters},${lat},${lng});

    node["natural"~"beach|peak|water"](around:${radiusMeters},${lat},${lng});
    way["natural"~"beach|peak|water"](around:${radiusMeters},${lat},${lng});
    relation["natural"~"beach|peak|water"](around:${radiusMeters},${lat},${lng});
  `;

  const body =
    mode === "food" ? food : mode === "activity" ? activity : `${food}\n${activity}`;

  return `
    [out:json][timeout:25];
    (
      ${body}
    );
    out center tags;
  `;
}

export function normalizeType(tags: Record<string, string>): DiscoveryType {
  const amenity = tags.amenity;
  const tourism = tags.tourism;
  const leisure = tags.leisure;
  const natural = tags.natural;

  if (amenity === "restaurant" || amenity === "fast_food") return "restaurant";
  if (amenity === "cafe") return "cafe";
  if (amenity === "bar" || amenity === "pub") return "bar";
  if (tourism === "museum") return "museum";
  if (tourism === "viewpoint") return "viewpoint";
  if (tourism === "attraction" || tourism === "gallery" || tourism === "zoo" || tourism === "theme_park") {
    return "attraction";
  }
  if (leisure === "park" || leisure === "nature_reserve" || natural === "beach" || natural === "peak") {
    return "nature";
  }

  return "activity";
}

export function buildDescription(type: DiscoveryType, tags: Record<string, string>): string {
  const parts = [
    tags.cuisine,
    tags.description,
    tags["addr:city"],
    tags["contact:website"],
  ].filter(Boolean);

  if (parts.length > 0) return parts.join(" • ");

  switch (type) {
    case "restaurant":
      return "Restaurant nearby";
    case "cafe":
      return "Cafe nearby";
    case "bar":
      return "Bar or pub nearby";
    case "museum":
      return "Museum nearby";
    case "viewpoint":
      return "Viewpoint nearby";
    case "nature":
      return "Nature spot nearby";
    case "attraction":
      return "Attraction nearby";
    default:
      return "Activity nearby";
  }
}

export function mapOverpassToItems(
  elements: any[],
  center: { lat: number; lng: number },
  fallbackCity: string
): DiscoveryItem[] {
  const seen = new Set<string>();

  return elements
    .map((el) => {
      const tags = el.tags || {};
      const name = tags.name?.trim();
      const lat = el.lat ?? el.center?.lat;
      const lng = el.lon ?? el.center?.lon;

      if (!name || lat == null || lng == null) return null;

      const city =
        tags["addr:city"] ||
        tags["is_in:city"] ||
        tags["addr:municipality"] ||
        fallbackCity;

      const type = normalizeType(tags);
      const distanceKm = haversineKm(center, { lat, lng });
      const id = `${el.type}-${el.id}`;

      const dedupeKey = `${name.toLowerCase()}-${Math.round(lat * 1000)}-${Math.round(lng * 1000)}`;
      if (seen.has(dedupeKey)) return null;
      seen.add(dedupeKey);

      const tagsList = [
        tags.amenity,
        tags.tourism,
        tags.leisure,
        tags.natural,
        tags.cuisine,
      ].filter(Boolean);

      return {
        id,
        name,
        type,
        city,
        lat,
        lng,
        description: buildDescription(type, tags),
        tags: tagsList,
        distanceKm: Number(distanceKm.toFixed(1)),
      } satisfies DiscoveryItem;
    })
    .filter(Boolean) as DiscoveryItem[];
}

export function filterByQuery(items: DiscoveryItem[], intent: SearchIntent): DiscoveryItem[] {
  if (!intent.query) return items;

  return items.filter((item) => {
    const haystack = [
      item.name,
      item.city,
      item.type,
      item.description,
      ...item.tags,
    ]
      .join(" ")
      .toLowerCase();

    if (intent.mode === "food" && !["restaurant", "cafe", "bar"].includes(item.type)) {
      return false;
    }

    if (intent.mode === "activity" && ["restaurant", "cafe", "bar"].includes(item.type)) {
      return false;
    }

    const intentTerms = intent.terms.filter(
      (t) => !FOOD_TERMS.includes(t) && !ACTIVITY_TERMS.includes(t)
    );

    if (intentTerms.length === 0) return true;

    return intentTerms.every((term) => haystack.includes(term));
  });
}