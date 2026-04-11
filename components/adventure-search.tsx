"use client"

import { useState } from "react"
import { Search, Compass, MapPin, Sparkles, Shuffle, ExternalLink, Star } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import type { Coordinates } from "@/hooks/use-location"
import { calculateDistance, formatDistance } from "@/hooks/use-location"
import { findMunicipality } from "@/data/swedish-municipalities"
import { getPlacesForCity, getGoogleMapsUrl, swedishPlaces } from "@/data/swedish-places"
import { parseSearchIntent, filterAndRankResults, type SearchItem } from "@/lib/parse-search-intent"

interface SearchResult {
  title: string
  items: SearchItem[]
  followUp: string
  location?: string
}

// Default to Stockholm if no location is available
const DEFAULT_LOCATION = { lat: 59.3293, lng: 18.0686, name: "Stockholm" }

function detectCity(input: string): { lat: number; lng: number; name: string } | null {
  if (!input.trim()) return null
  
  const lowered = input.toLowerCase().trim()
  
  // Check for common city name variations
  const cityMappings: Record<string, string> = {
    "gothenburg": "göteborg",
    "goteborg": "göteborg",
    "malmö": "malmö",
    "malmo": "malmö",
  }
  
  const normalizedQuery = cityMappings[lowered] || lowered
  
  // First try to find the city using the municipalities data
  const municipality = findMunicipality(normalizedQuery)
  if (municipality) {
    return { lat: municipality.lat, lng: municipality.lng, name: municipality.name }
  }
  
  // Also check within the query for city names
  for (const [key, value] of Object.entries(cityMappings)) {
    if (lowered.includes(key)) {
      const muni = findMunicipality(value)
      if (muni) return { lat: muni.lat, lng: muni.lng, name: muni.name }
    }
  }
  
  return null
}

function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

interface AdventureSearchProps {
  userCoordinates: Coordinates | null
  locationLoading: boolean
  cityName: string | null
}

export function AdventureSearch({ userCoordinates, cityName }: AdventureSearchProps) {
  const [query, setQuery] = useState("")
  const [result, setResult] = useState<SearchResult | null>(null)

  const handleExplore = () => {
    const detectedCity = detectCity(query)
    const intent = parseSearchIntent(query)
    
    // Determine location
    let locationName: string
    let userLocation = userCoordinates ? { lat: userCoordinates.latitude, lng: userCoordinates.longitude } : undefined
    
    if (detectedCity) {
      locationName = detectedCity.name
    } else if (cityName) {
      locationName = cityName
    } else {
      locationName = DEFAULT_LOCATION.name
    }
    
    // Get places for the city
    let cityPlaces = getPlacesForCity(locationName)
    
    // Use the intent-based filtering and ranking if there's a query
    let rankedResults: SearchItem[]
    if (query.trim()) {
      // Use the advanced search intent parsing
      const ranked = filterAndRankResults(cityPlaces, intent, userLocation)
      rankedResults = ranked.map(r => r.item)
      
      // If no results matched, fall back to all places from that city
      if (rankedResults.length === 0) {
        rankedResults = shuffleArray(cityPlaces)
      }
    } else {
      // No query - just shuffle all places from the city
      rankedResults = shuffleArray(cityPlaces)
    }
    
    // Take top 5 results
    const items = rankedResults.slice(0, 5)
    
    // Create contextual title
    let title = `Discover ${locationName}`
    if (intent.mealIntent) {
      const mealLabel = intent.mealIntent.charAt(0).toUpperCase() + intent.mealIntent.slice(1)
      title = `${mealLabel} spots in ${locationName}`
    } else if (intent.activityTags.length > 0) {
      const activityLabel = intent.activityTags[0].charAt(0).toUpperCase() + intent.activityTags[0].slice(1)
      title = `${activityLabel} in ${locationName}`
    } else if (intent.typeIntent.includes("restaurant") || intent.typeIntent.includes("cafe")) {
      title = `Places to eat in ${locationName}`
    }
    
    setResult({
      title,
      items,
      followUp: "Click Explore again for more ideas!",
      location: locationName,
    })
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleExplore()
    }
  }

  return (
    <Card className="border-border bg-card overflow-hidden">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-3 text-xl">
          <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Compass className="h-5 w-5" />
          </div>
          <span>Discover something spontaneous</span>
        </CardTitle>
        <p className="text-sm text-muted-foreground mt-2">
          Try typing any city or activity 🇸🇪
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="lunch in Stockholm, coffee in Malmö, museum..."
              className="pl-10 bg-input border-border h-11"
            />
          </div>
          <Button
            onClick={handleExplore}
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-6 gap-2 h-11"
          >
            <Sparkles className="h-4 w-4" />
            Explore
          </Button>
        </div>

        {userCoordinates && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="h-3 w-3 text-primary" />
            <span>Distances calculated from your location</span>
          </div>
        )}

        {result && (
          <div className="rounded-lg bg-muted border border-border p-5 space-y-4 animate-in fade-in-50 slide-in-from-bottom-2 duration-300">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-foreground flex items-center gap-2">
                <span className="text-primary">&#10022;</span>
                {result.title}
              </h3>
              <Button
                variant="outline"
                size="sm"
                onClick={handleExplore}
                className="text-muted-foreground hover:text-primary hover:border-primary h-8 px-3"
              >
                <Shuffle className="h-3 w-3 mr-1.5" />
                Shuffle
              </Button>
            </div>
            
            {result.items.length > 0 ? (
              <ul className="space-y-3">
                {result.items.map((item, index) => {
                  const distance = userCoordinates && item.latitude && item.longitude
                    ? formatDistance(calculateDistance(
                        userCoordinates.latitude,
                        userCoordinates.longitude,
                        item.latitude,
                        item.longitude
                      ))
                    : null

                  const googleUrl = getGoogleMapsUrl(item)

                  return (
                    <li key={item.id} className="flex items-start justify-between gap-3 p-3 rounded-md bg-card border border-border hover:border-primary/30 transition-colors">
                      <div className="flex items-start gap-3 flex-1 min-w-0">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-primary/10 text-primary text-xs font-bold">{index + 1}</span>
                        <div className="space-y-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <a
                              href={googleUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-semibold text-foreground hover:text-primary transition-colors"
                            >
                              {item.name}
                            </a>
                            <a
                              href={googleUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors"
                            >
                              <Star className="h-3 w-3" />
                              <span>Reviews</span>
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          </div>
                          <p className="text-sm text-muted-foreground">{item.description}</p>
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="inline-block text-xs text-primary bg-primary/10 px-2 py-0.5 rounded-md">{item.type}</span>
                            {item.categories && item.categories.map(cat => (
                              <span key={cat} className="inline-block text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-md">{cat}</span>
                            ))}
                          </div>
                        </div>
                      </div>
                      {distance && (
                        <span className="shrink-0 text-xs text-muted-foreground bg-muted px-2 py-1 rounded-md flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {distance}
                        </span>
                      )}
                    </li>
                  )
                })}
              </ul>
            ) : (
              <p className="text-muted-foreground text-center py-4">No results found. Try a different search!</p>
            )}
            
            {result.items.length > 0 && (
              <p className="text-sm text-muted-foreground flex items-center gap-2 border-t border-border pt-4">
                <Sparkles className="h-4 w-4 text-primary" />
                {result.followUp}
              </p>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
