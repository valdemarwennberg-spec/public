import { NextRequest, NextResponse } from "next/server"
import {
  parseSearchIntent,
  buildOverpassQuery,
  mapOverpassToItems,
  filterByQuery,
  shuffleArray,
  haversineKm,
  type DiscoveryItem,
} from "@/lib/parse-search-intent"

const NOMINATIM_URL = "https://nominatim.openstreetmap.org/search"
const OVERPASS_URL = "https://overpass-api.de/api/interpreter"

async function geocodeCity(cityText: string): Promise<{ lat: number; lng: number; name: string } | null> {
  const url = new URL(NOMINATIM_URL)
  url.searchParams.set("q", `${cityText}, Sweden`)
  url.searchParams.set("format", "json")
  url.searchParams.set("limit", "1")
  url.searchParams.set("countrycodes", "se")

  const res = await fetch(url.toString(), {
    headers: { "User-Agent": "SwedenWonder/1.0" },
    next: { revalidate: 86400 }, // Cache for 24 hours
  })

  if (!res.ok) return null

  const data = await res.json()
  if (!data || data.length === 0) return null

  return {
    lat: parseFloat(data[0].lat),
    lng: parseFloat(data[0].lon),
    name: data[0].display_name?.split(",")[0] || cityText,
  }
}

async function fetchOverpassData(
  center: { lat: number; lng: number },
  mode: "mixed" | "food" | "activity"
): Promise<any[]> {
  // Use smaller radius (3km) to reduce response size and query time
  const query = buildOverpassQuery(center, mode, 3000)

  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), 8000) // 8 second timeout

  try {
    const res = await fetch(OVERPASS_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: `data=${encodeURIComponent(query)}`,
      cache: "no-store",
      signal: controller.signal,
    })

    clearTimeout(timeoutId)

    if (!res.ok) {
      console.error(`Overpass API error: ${res.status}`)
      return []
    }

    const data = await res.json()
    return data.elements || []
  } catch (error) {
    clearTimeout(timeoutId)
    console.error("Overpass fetch error:", error)
    return [] // Return empty array on timeout/error
  }
}

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const query = searchParams.get("q") || ""
  const userLat = searchParams.get("lat")
  const userLng = searchParams.get("lng")
  const shuffle = searchParams.get("shuffle") === "true"

  try {
    const intent = parseSearchIntent(query)

    let center: { lat: number; lng: number } | null = null
    let cityName = "your area"

    // Try to geocode city from query
    if (intent.cityText) {
      const geocoded = await geocodeCity(intent.cityText)
      if (geocoded) {
        center = { lat: geocoded.lat, lng: geocoded.lng }
        cityName = geocoded.name
      }
    }

    // Fall back to user location
    if (!center && userLat && userLng) {
      center = { lat: parseFloat(userLat), lng: parseFloat(userLng) }
      cityName = "your location"
    }

    // Default to Stockholm if nothing else
    if (!center) {
      center = { lat: 59.3293, lng: 18.0686 }
      cityName = "Stockholm"
    }

    // Fetch real places from Overpass API
    const elements = await fetchOverpassData(center, intent.mode)

    // Map to our format
    let items = mapOverpassToItems(elements, center, cityName)

    // If no results, return success with empty array (not an error)
    if (items.length === 0) {
      return NextResponse.json({
        success: true,
        query: intent.query,
        mode: intent.mode,
        center: { ...center, name: cityName },
        count: 0,
        items: [],
        message: `No places found in ${cityName}. Try a larger city or different search term.`,
      })
    }

    // Filter by query terms
    items = filterByQuery(items, intent)

    // Add distance from center
    items = items.map((item) => ({
      ...item,
      distanceKm: haversineKm(center!, { lat: item.lat, lng: item.lng }),
    }))

    // Sort by distance
    items.sort((a, b) => (a.distanceKm || 0) - (b.distanceKm || 0))

    // Shuffle if requested
    if (shuffle) {
      items = shuffleArray(items)
    }

    // Limit results
    items = items.slice(0, 20)

    return NextResponse.json({
      success: true,
      query: intent.query,
      mode: intent.mode,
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
