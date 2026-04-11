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

// Find matching city name from our data
function findMatchingCity(query: string): string | null {
  const normalized = normalizeCity(query)
  
  // Get unique cities from data
  const citiesInData = [...new Set(swedishPlaces.map(p => p.city))]
  
  // Try exact match first
  for (const city of citiesInData) {
    if (normalizeCity(city) === normalized) {
      return city
    }
  }
  
  // Try partial match
  for (const city of citiesInData) {
    if (normalizeCity(city).includes(normalized) || normalized.includes(normalizeCity(city))) {
      return city
    }
  }
  
  return null
}

// Extract city from query
function extractCityFromQuery(query: string): string | null {
  const words = query.toLowerCase().split(/\s+/)
  
  for (const word of words) {
    const match = findMatchingCity(word)
    if (match) return match
  }
  
  // Try multi-word combinations
  for (let i = 0; i < words.length - 1; i++) {
    const twoWords = `${words[i]} ${words[i + 1]}`
    const match = findMatchingCity(twoWords)
    if (match) return match
  }
  
  return null
}

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const query = searchParams.get("q") || ""
  const userLat = searchParams.get("lat")
  const userLng = searchParams.get("lng")
  const shuffle = searchParams.get("shuffle") === "true"

  try {
    const mode = detectMode(query)
    
    let cityName: string | null = null
    let center: { lat: number; lng: number } | null = null

    // First try to find city in our data
    cityName = extractCityFromQuery(query)
    
    // If not found, try geocoding
    if (!cityName && query.trim()) {
      const geocoded = await geocodeCity(query.split(/\s+/)[0])
      if (geocoded) {
        center = { lat: geocoded.lat, lng: geocoded.lng }
        // Try to match geocoded city to our data
        cityName = findMatchingCity(geocoded.name)
        if (!cityName) {
          cityName = geocoded.name
        }
      }
    }

    // Fall back to user location
    if (!cityName && userLat && userLng) {
      center = { lat: parseFloat(userLat), lng: parseFloat(userLng) }
      
      // Find nearest city in our data
      let minDist = Infinity
      for (const place of swedishPlaces) {
        const dist = haversineKm(center, { lat: place.latitude, lng: place.longitude })
        if (dist < minDist) {
          minDist = dist
          cityName = place.city
        }
      }
    }

    // Default to Stockholm
    if (!cityName) {
      cityName = "Stockholm"
    }

    // Get center coordinates from first place in city
    if (!center) {
      const firstPlace = swedishPlaces.find(p => p.city === cityName)
      if (firstPlace) {
        center = { lat: firstPlace.latitude, lng: firstPlace.longitude }
      } else {
        center = { lat: 59.3293, lng: 18.0686 } // Stockholm default
      }
    }

    // Filter places by city
    let items = swedishPlaces.filter(p => p.city === cityName)

    // Filter by mode
    if (mode === "food") {
      items = items.filter(p => p.type === "restaurant" || p.type === "cafe")
    } else if (mode === "activity") {
      items = items.filter(p => p.type === "attraction")
    }

    // Add distance
    items = items.map(item => ({
      ...item,
      distanceKm: haversineKm(center!, { lat: item.latitude, lng: item.longitude }),
    }))

    // Sort by distance or shuffle
    if (shuffle) {
      items = shuffleArray(items)
    } else {
      items.sort((a, b) => (a.distanceKm || 0) - (b.distanceKm || 0))
    }

    // Limit results
    items = items.slice(0, 10)

    return NextResponse.json({
      success: true,
      query,
      mode,
      center: { ...center, name: cityName },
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
