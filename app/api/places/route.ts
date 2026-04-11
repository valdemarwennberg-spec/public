import { NextRequest, NextResponse } from "next/server"
import { swedishPlaces, type SearchItem } from "@/data/swedish-places"

const NOMINATIM_URL = "https://nominatim.openstreetmap.org"

// Activity keywords mapped to place types
const ACTIVITY_KEYWORDS: Record<string, string[]> = {
  restaurant: ["restaurant"],
  lunch: ["restaurant", "cafe"],
  dinner: ["restaurant"],
  eat: ["restaurant", "cafe"],
  food: ["restaurant"],
  pizza: ["restaurant"],
  sushi: ["restaurant"],
  cafe: ["cafe"],
  coffee: ["cafe"],
  fika: ["cafe"],
  bar: ["bar"],
  pub: ["bar"],
  drinks: ["bar"],
  museum: ["museum", "attraction"],
  culture: ["museum", "attraction"],
  history: ["museum", "attraction"],
  hiking: ["nature"],
  nature: ["nature"],
  park: ["nature"],
  beach: ["nature"],
  swimming: ["nature"],
  swim: ["nature"],
  spa: ["nature"],
  shopping: ["attraction"],
  hotel: ["attraction"],
  attraction: ["attraction"],
  sightseeing: ["attraction"],
}

// Calculate distance between two coordinates in km
function calculateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371
  const dLat = ((lat2 - lat1) * Math.PI) / 180
  const dLon = ((lon2 - lon1) * Math.PI) / 180
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return R * c
}

// Geocode a city name to coordinates
async function geocodeCity(city: string): Promise<{ lat: number; lon: number; displayName: string } | null> {
  try {
    const res = await fetch(
      `${NOMINATIM_URL}/search?q=${encodeURIComponent(city)},Sweden&format=json&limit=1&addressdetails=1`,
      {
        headers: { "User-Agent": "VisitSweden/1.0" },
        cache: "force-cache",
      }
    )
    
    if (!res.ok) return null
    
    const data = await res.json()
    if (data.length === 0) return null
    
    return {
      lat: parseFloat(data[0].lat),
      lon: parseFloat(data[0].lon),
      displayName: data[0].display_name.split(",")[0],
    }
  } catch {
    return null
  }
}

// Parse the search query to detect activity type and city
function parseQuery(query: string): { city: string | null; activityTypes: string[]; isActivityOnly: boolean } {
  const lowered = query.toLowerCase().trim()
  const words = lowered.split(/\s+/)
  
  let activityTypes: string[] = []
  let cityWords: string[] = []
  
  for (const word of words) {
    if (ACTIVITY_KEYWORDS[word]) {
      activityTypes.push(...ACTIVITY_KEYWORDS[word])
    } else if (!["in", "at", "near", "around", "i", "på", "nära"].includes(word)) {
      cityWords.push(word)
    }
  }
  
  const city = cityWords.length > 0 ? cityWords.join(" ") : null
  const isActivityOnly = activityTypes.length > 0 && !city
  
  return { city, activityTypes: [...new Set(activityTypes)], isActivityOnly }
}

// Find places near coordinates
function findPlacesNearby(
  center: { lat: number; lon: number },
  userLocation: { lat: number; lon: number } | null,
  activityTypes: string[],
  radiusKm: number = 50,
  limit: number = 20
): (SearchItem & { distanceKm: number })[] {
  // Calculate distance from center for each place
  let places = swedishPlaces.map(place => ({
    ...place,
    distanceFromCenter: calculateDistance(center.lat, center.lon, place.latitude, place.longitude),
    distanceKm: userLocation 
      ? calculateDistance(userLocation.lat, userLocation.lon, place.latitude, place.longitude)
      : calculateDistance(center.lat, center.lon, place.latitude, place.longitude)
  }))
  
  // Filter by radius from center
  places = places.filter(p => p.distanceFromCenter <= radiusKm)
  
  // Filter by activity type if specified
  if (activityTypes.length > 0) {
    places = places.filter(p => activityTypes.includes(p.type))
  }
  
  // Sort by distance from user (or center if no user location)
  places.sort((a, b) => a.distanceKm - b.distanceKm)
  
  return places.slice(0, limit)
}

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const query = searchParams.get("q") || ""
  const userLat = searchParams.get("lat") ? parseFloat(searchParams.get("lat")!) : null
  const userLon = searchParams.get("lon") ? parseFloat(searchParams.get("lon")!) : null
  const sort = searchParams.get("sort") || "distance"
  
  if (!query.trim()) {
    return NextResponse.json({
      success: false,
      error: "Please enter a city or activity",
      results: [],
    })
  }
  
  // Parse the query
  const { city, activityTypes, isActivityOnly } = parseQuery(query)
  
  let center: { lat: number; lon: number; displayName: string } | null = null
  let radiusKm = 50
  
  if (isActivityOnly) {
    // Activity only search - use user location
    if (!userLat || !userLon) {
      return NextResponse.json({
        success: false,
        error: "Please enable location services or enter a city name",
        results: [],
      })
    }
    center = { lat: userLat, lon: userLon, displayName: "Your location" }
    radiusKm = 30
  } else if (city) {
    // City search - geocode the city
    center = await geocodeCity(city)
    if (!center) {
      return NextResponse.json({
        success: false,
        error: `Could not find "${city}" in Sweden. Try another city name.`,
        results: [],
        suggestions: ["Stockholm", "Gothenburg", "Malmö", "Uppsala", "Västerås"],
      })
    }
    radiusKm = 50
  } else {
    return NextResponse.json({
      success: false,
      error: "Please enter a city or activity",
      results: [],
    })
  }
  
  const userLocation = userLat && userLon ? { lat: userLat, lon: userLon } : null
  
  // Find nearby places from our static data
  let places = findPlacesNearby(center, userLocation, activityTypes, radiusKm, 30)
  
  // Sort by rating if requested
  if (sort === "rating") {
    places.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0))
  }
  
  // Map to API response format
  const results = places.map(place => ({
    id: place.id,
    name: place.name,
    category: place.categories[0] || place.type,
    type: place.type,
    description: place.description,
    address: `${place.city}, Sweden`,
    latitude: place.latitude,
    longitude: place.longitude,
    distanceKm: place.distanceKm,
    googleMapsUrl: place.googleUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.name + " " + place.city + " Sweden")}`,
    googleReviewsUrl: place.googleUrl || `https://www.google.com/maps/search/${encodeURIComponent(place.name + " " + place.city + " Sweden")}`,
    rating: place.rating ?? null,
    cuisine: place.categories.join(", ") || null,
    openingHours: null,
  }))
  
  // Generate related suggestions based on what types we found
  const foundTypes = [...new Set(places.map(p => p.type))]
  const relatedSuggestions = foundTypes.slice(0, 4).map(type => ({
    label: `More ${type}s`,
    query: `${type} in ${center!.displayName}`,
  }))
  
  return NextResponse.json({
    success: true,
    query,
    location: {
      name: center.displayName,
      lat: center.lat,
      lon: center.lon,
    },
    resultCount: results.length,
    results,
    relatedSuggestions,
  })
}
