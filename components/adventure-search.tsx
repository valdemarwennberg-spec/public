"use client"

import { useState } from "react"
import { Search, Compass, MapPin, Sparkles, Shuffle, ExternalLink, Star } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import type { Coordinates } from "@/hooks/use-location"
import { calculateDistance, formatDistance } from "@/hooks/use-location"
import { findMunicipality } from "@/data/swedish-municipalities"
import { getPlacesForCity, type Place } from "@/data/swedish-places"

interface SearchResult {
  title: string
  items: Place[]
  followUp: string
  location?: string
}

// Default to Stockholm if no location is available
const DEFAULT_LOCATION = { lat: 59.3293, lng: 18.0686, name: "Stockholm" }

function detectCity(input: string): { lat: number; lng: number; name: string } | null {
  if (!input.trim()) return null
  
  const lowered = input.toLowerCase().trim()
  
  // First try to find the city using the municipalities data
  const municipality = findMunicipality(lowered)
  if (municipality) {
    return { lat: municipality.lat, lng: municipality.lng, name: municipality.name }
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

// Activity keywords mapped to categories
const activityCategories: Record<string, string[]> = {
  lunch: ["Restaurant", "Seafood", "Fine Dining"],
  dinner: ["Restaurant", "Seafood", "Fine Dining"],
  eat: ["Restaurant", "Seafood", "Fine Dining"],
  food: ["Restaurant", "Seafood", "Fine Dining"],
  restaurant: ["Restaurant", "Seafood", "Fine Dining"],
  coffee: ["Coffee", "Café", "Bakery"],
  fika: ["Café", "Coffee", "Bakery"],
  cafe: ["Café", "Coffee", "Bakery"],
  café: ["Café", "Coffee", "Bakery"],
  breakfast: ["Café", "Coffee", "Bakery", "Restaurant"],
  brunch: ["Café", "Restaurant", "Coffee"],
  drinks: ["Bar", "Pub"],
  bar: ["Bar", "Pub"],
  beer: ["Bar", "Pub"],
  pub: ["Bar", "Pub"],
  nightlife: ["Bar", "Pub", "Music"],
  museum: ["Museum", "History"],
  culture: ["Museum", "History", "Culture"],
  history: ["History", "Museum"],
  nature: ["Nature", "Park", "Hiking", "Beach"],
  park: ["Park", "Nature"],
  hike: ["Hiking", "Nature"],
  hiking: ["Hiking", "Nature"],
  swim: ["Swimming", "Beach", "Wellness"],
  beach: ["Beach", "Swimming"],
  sauna: ["Wellness", "Swimming"],
  view: ["Views", "Nature"],
  sightseeing: ["History", "Museum", "Views", "Attraction"],
  shopping: ["Market", "Shopping"],
  market: ["Market"],
}

function detectActivity(input: string): string[] | null {
  const lowered = input.toLowerCase()
  for (const [keyword, categories] of Object.entries(activityCategories)) {
    if (lowered.includes(keyword)) {
      return categories
    }
  }
  return null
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
    const detectedActivity = detectActivity(query)
    
    // Determine base coordinates - always have a fallback
    let baseCoords: { lat: number; lng: number }
    let locationName: string
    
    if (detectedCity) {
      baseCoords = { lat: detectedCity.lat, lng: detectedCity.lng }
      locationName = detectedCity.name
    } else if (userCoordinates) {
      baseCoords = { lat: userCoordinates.latitude, lng: userCoordinates.longitude }
      locationName = cityName || "your area"
    } else {
      baseCoords = { lat: DEFAULT_LOCATION.lat, lng: DEFAULT_LOCATION.lng }
      locationName = DEFAULT_LOCATION.name
    }
    
    // Get real places for this city
    let allPlaces = getPlacesForCity(locationName, baseCoords)
    
    // Filter by activity if detected
    if (detectedActivity) {
      const filtered = allPlaces.filter(place => 
        detectedActivity.some(cat => place.category.toLowerCase().includes(cat.toLowerCase()))
      )
      // Only use filtered if we have results, otherwise show all
      if (filtered.length > 0) {
        allPlaces = filtered
      }
    }
    
    // Shuffle and pick 5 random places
    const items = shuffleArray(allPlaces).slice(0, 5)
    
    // Sort by distance if we have user coordinates
    if (userCoordinates) {
      items.sort((a, b) => {
        const distA = calculateDistance(userCoordinates.latitude, userCoordinates.longitude, a.coordinates.lat, a.coordinates.lng)
        const distB = calculateDistance(userCoordinates.latitude, userCoordinates.longitude, b.coordinates.lat, b.coordinates.lng)
        return distA - distB
      })
    }
    
    // Create a contextual title based on activity
    let title = `Things to do in ${locationName}`
    if (detectedActivity) {
      const activityWord = Object.entries(activityCategories).find(([keyword]) => 
        query.toLowerCase().includes(keyword)
      )?.[0]
      if (activityWord) {
        title = `${activityWord.charAt(0).toUpperCase() + activityWord.slice(1)} spots in ${locationName}`
      }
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
              placeholder="Stockholm, Gothenburg, Uppsala..."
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
                  const distance = userCoordinates
                    ? formatDistance(calculateDistance(
                        userCoordinates.latitude,
                        userCoordinates.longitude,
                        item.coordinates.lat,
                        item.coordinates.lng
                      ))
                    : null

                  return (
                    <li key={index} className="flex items-start justify-between gap-3 p-3 rounded-md bg-card border border-border hover:border-primary/30 transition-colors">
                      <div className="flex items-start gap-3 flex-1 min-w-0">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-primary/10 text-primary text-xs font-bold">{index + 1}</span>
                        <div className="space-y-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <a
                              href={item.googleUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-semibold text-foreground hover:text-primary transition-colors"
                            >
                              {item.name}
                            </a>
                            {item.rating && (
                              <span className="inline-flex items-center gap-1 text-xs bg-primary/20 text-primary px-1.5 py-0.5 rounded">
                                <Star className="h-3 w-3 fill-primary" />
                                {item.rating}
                              </span>
                            )}
                            <a
                              href={item.googleUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors"
                            >
                              <span>Google Maps</span>
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          </div>
                          <p className="text-sm text-muted-foreground">{item.description}</p>
                          <span className="inline-block text-xs text-primary bg-primary/10 px-2 py-0.5 rounded-md">{item.category}</span>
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
              <p className="text-muted-foreground text-center py-4">{result.followUp}</p>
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
