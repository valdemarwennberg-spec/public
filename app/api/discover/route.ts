import { NextRequest, NextResponse } from "next/server"
import { swedishPlaces } from "@/data/swedish-places"

const NOMINATIM_URL = "https://nominatim.openstreetmap.org/search"

// Haversine formula to calculate distance in km
function haversineKm(
  a: { lat: number; lng: number },
  b: { lat: number; lng: number }
): number {
  const R = 6371
  const dLat = ((b.lat - a.lat) * Math.PI) / 180
  const dLng = ((b.lng - a.lng) * Math.PI) / 180
  const lat1 = (a.lat * Math.PI) / 180
  const lat2 = (b.lat * Math.PI) / 180
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2
  return 2 * R * Math.asin(Math.sqrt(h))
}

function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

async function geocodeCity(cityText: string): Promise<{ lat: number; lng: number; name: string } | null> {
  try {
    const url = new URL(NOMINATIM_URL)
    url.searchParams.set("q", `${cityText}, Sweden`)
    url.searchParams.set("format", "json")
    url.searchParams.set("limit", "1")
    url.searchParams.set("countrycodes", "se")

    const res = await fetch(url.toString(), {
      headers: { "User-Agent": "WanderAI/1.0" },
      next: { revalidate: 86400 },
    })

    if (!res.ok) return null

    const data = await res.json()
    if (!data || data.length === 0) return null

    return {
      lat: parseFloat(data[0].lat),
      lng: parseFloat(data[0].lon),
      name: data[0].display_name?.split(",")[0] || cityText,
    }
  } catch {
    return null
  }
}

// Detect activity type from query
function detectMode(query: string): "food" | "activity" | "mixed" {
  const lower = query.toLowerCase()
  const foodTerms = ["lunch", "dinner", "eat", "food", "restaurant", "fika", "coffee", "cafe", "café", "breakfast", "brunch", "bar", "pub", "drinks"]
  const activityTerms = ["museum", "park", "nature", "hike", "hiking", "beach", "swim", "sightseeing", "history", "culture", "art", "ski", "adventure"]
  
  const isFood = foodTerms.some(t => lower.includes(t))
  const isActivity = activityTerms.some(t => lower.includes(t))
  
  if (isFood && !isActivity) return "food"
  if (isActivity && !isFood) return "activity"
  return "mixed"
}

// Normalize city name for matching
function normalizeCity(city: string): string {
  return city.toLowerCase()
    .replace(/ö/g, "o")
    .replace(/ä/g, "a")
    .replace(/å/g, "a")
    .replace(/é/g, "e")
    .trim()
}

// Extract city name from query (removing activity keywords)
function extractCityFromQuery(query: string): string {
  const activityTerms = ["lunch", "dinner", "eat", "food", "restaurant", "fika", "coffee", "cafe", "café", "breakfast", "brunch", "bar", "pub", "drinks", "museum", "park", "nature", "hike", "hiking", "beach", "swim", "sightseeing", "history", "culture", "art", "ski", "adventure", "in", "i", "near", "nära"]
  
  const words = query.toLowerCase().split(/\s+/)
  const cityWords = words.filter(w => !activityTerms.includes(w))
  
  return cityWords.join(" ").trim()
}

// Find places within radius of coordinates
function findPlacesNearby(
  center: { lat: number; lng: number },
  radiusKm: number,
  mode: "food" | "activity" | "mixed"
) {
  let places = swedishPlaces.map(place => ({
    ...place,
    distanceKm: haversineKm(center, { lat: place.latitude, lng: place.longitude })
  }))
  
  // Filter by radius
  places = places.filter(p => p.distanceKm <= radiusKm)
  
  // Filter by mode
  if (mode === "food") {
    places = places.filter(p => p.type === "restaurant" || p.type === "cafe")
  } else if (mode === "activity") {
    places = places.filter(p => p.type === "attraction")
  }
  
  // Sort by distance
  places.sort((a, b) => a.distanceKm - b.distanceKm)
  
  return places
}

// Find exact city match
function findPlacesInCity(cityName: string, mode: "food" | "activity" | "mixed") {
  const normalized = normalizeCity(cityName)
  
  let places = swedishPlaces.filter(p => normalizeCity(p.city) === normalized)
  
  // Filter by mode
  if (mode === "food") {
    places = places.filter(p => p.type === "restaurant" || p.type === "cafe")
  } else if (mode === "activity") {
    places = places.filter(p => p.type === "attraction")
  }
  
  return places.map(p => ({ ...p, distanceKm: 0 }))
}

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const query = searchParams.get("q") || ""
  const userLat = searchParams.get("lat")
  const userLng = searchParams.get("lng")
  const shuffle = searchParams.get("shuffle") === "true"

  try {
    const mode = detectMode(query)
    const cityQuery = extractCityFromQuery(query)
    
    let searchCenter: { lat: number; lng: number } | null = null
    let cityName = ""
    let items: any[] = []

    // Step 1: Try to find exact city match in our data
    if (cityQuery) {
      items = findPlacesInCity(cityQuery, mode)
      if (items.length > 0) {
        cityName = items[0].city
        searchCenter = { lat: items[0].latitude, lng: items[0].longitude }
      }
    }

    // Step 2: If no exact match, geocode the city and find nearby places
    if (items.length === 0 && cityQuery) {
      const geocoded = await geocodeCity(cityQuery)
      if (geocoded) {
        searchCenter = { lat: geocoded.lat, lng: geocoded.lng }
        cityName = geocoded.name
        
        // Find places within 50km of the geocoded location
        items = findPlacesNearby(searchCenter, 50, mode)
      }
    }

    // Step 3: If still no results and user has location, use that
    if (items.length === 0 && userLat && userLng) {
      searchCenter = { lat: parseFloat(userLat), lng: parseFloat(userLng) }
      cityName = "your location"
      items = findPlacesNearby(searchCenter, 50, mode)
    }

    // Step 4: Default to Stockholm if nothing else works
    if (items.length === 0) {
      searchCenter = { lat: 59.3293, lng: 18.0686 }
      cityName = "Stockholm"
      items = findPlacesInCity("Stockholm", mode)
    }

    // Calculate distance from user if they have location
    if (userLat && userLng) {
      const userLocation = { lat: parseFloat(userLat), lng: parseFloat(userLng) }
      items = items.map(item => ({
        ...item,
        distanceKm: haversineKm(userLocation, { lat: item.latitude, lng: item.longitude })
      }))
      // Re-sort by distance from user
      items.sort((a, b) => a.distanceKm - b.distanceKm)
    }

    // Shuffle if requested
    if (shuffle) {
      items = shuffleArray(items)
    }

    // Limit results
    items = items.slice(0, 10)

    return NextResponse.json({
      success: true,
      query,
      mode,
      center: searchCenter ? { ...searchCenter, name: cityName } : null,
      count: items.length,
      items,
    })
  } catch (error) {
    console.error("Discover API error:", error)
    return NextResponse.json(
      { success: false, error: "Failed to fetch places", items: [] },
      { status: 500 }
    )
  }
}
