"use client"

import { useState } from "react"
import { Search, Compass, MapPin, Sparkles, Shuffle } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"
import type { Coordinates } from "@/hooks/use-location"
import { calculateDistance, formatDistance } from "@/hooks/use-location"
import { findMunicipality } from "@/data/swedish-municipalities"

interface SearchResultItem {
  name: string
  description: string
  coordinates: { lat: number; lng: number }
  category: string
}

interface SearchResult {
  title: string
  items: SearchResultItem[]
  followUp: string
  location?: string
}

// Spontaneous activities database
const activities: SearchResultItem[] = [
  // Food
  { name: "Cozy Neighborhood Tavern", description: "Traditional Swedish husmanskost with local ingredients", category: "Restaurant", coordinates: { lat: 0, lng: 0 } },
  { name: "Hidden Sushi Spot", description: "Small local place, amazing omakase", category: "Restaurant", coordinates: { lat: 0, lng: 0 } },
  { name: "Harbor Kitchen", description: "Fresh fish with ocean views", category: "Seafood", coordinates: { lat: 0, lng: 0 } },
  { name: "Meatball House", description: "Classic Swedish meatballs done right", category: "Traditional", coordinates: { lat: 0, lng: 0 } },
  { name: "Nordic Vegan Bistro", description: "Creative plant-based Nordic cuisine", category: "Vegan", coordinates: { lat: 0, lng: 0 } },
  { name: "Street Food Stand", description: "Tunnbrödsrulle & local craft beer", category: "Street Food", coordinates: { lat: 0, lng: 0 } },
  { name: "Farm-to-Table Kitchen", description: "Seasonal Swedish ingredients, cozy vibes", category: "Restaurant", coordinates: { lat: 0, lng: 0 } },
  // Cafés
  { name: "Bookshop Fika", description: "Read, have coffee, stay forever", category: "Café", coordinates: { lat: 0, lng: 0 } },
  { name: "Courtyard Café", description: "Hidden oasis in the city center", category: "Café", coordinates: { lat: 0, lng: 0 } },
  { name: "Cinnamon Bun House", description: "Best kanelbullar in town", category: "Bakery", coordinates: { lat: 0, lng: 0 } },
  { name: "Local Roastery", description: "House-roasted coffee, hipster vibes", category: "Coffee", coordinates: { lat: 0, lng: 0 } },
  { name: "Lakeside Café", description: "Coffee with stunning water views", category: "Café", coordinates: { lat: 0, lng: 0 } },
  { name: "Vintage Fika Spot", description: "Retro furniture & semlor year-round", category: "Café", coordinates: { lat: 0, lng: 0 } },
  { name: "Garden Café", description: "Outdoor seating among the flowers", category: "Café", coordinates: { lat: 0, lng: 0 } },
  // Explore
  { name: "Sunset Viewpoint", description: "Magical views over the water at golden hour", category: "Views", coordinates: { lat: 0, lng: 0 } },
  { name: "Street Art Walk", description: "Murals & hidden galleries to discover", category: "Art", coordinates: { lat: 0, lng: 0 } },
  { name: "Flea Market", description: "Vintage finds & curiosities", category: "Shopping", coordinates: { lat: 0, lng: 0 } },
  { name: "Secret Forest Trail", description: "Peaceful nature walk near the city", category: "Nature", coordinates: { lat: 0, lng: 0 } },
  { name: "Historic Alley", description: "Cobblestones, old buildings & boutiques", category: "History", coordinates: { lat: 0, lng: 0 } },
  { name: "Lakeside Sauna", description: "Traditional Swedish cold plunge & relaxation", category: "Wellness", coordinates: { lat: 0, lng: 0 } },
  { name: "Design District", description: "Scandinavian design shops & galleries", category: "Design", coordinates: { lat: 0, lng: 0 } },
  { name: "Old Town Walk", description: "Medieval streets & hidden courtyards", category: "History", coordinates: { lat: 0, lng: 0 } },
  // Adventure
  { name: "Random Fika Stop", description: "Walk into the nearest café you see", category: "Adventure", coordinates: { lat: 0, lng: 0 } },
  { name: "Bus to End of Line", description: "See where you end up", category: "Adventure", coordinates: { lat: 0, lng: 0 } },
  { name: "Follow the Music", description: "Hear live music? Go there", category: "Adventure", coordinates: { lat: 0, lng: 0 } },
  { name: "Ask a Local", description: "Best tips come from strangers", category: "Adventure", coordinates: { lat: 0, lng: 0 } },
  { name: "Get Lost on Purpose", description: "Put away your phone for an hour", category: "Adventure", coordinates: { lat: 0, lng: 0 } },
  { name: "Park Picnic", description: "Buy something tasty, find a bench", category: "Adventure", coordinates: { lat: 0, lng: 0 } },
  { name: "Archipelago Trip", description: "Take the next ferry to the islands", category: "Nature", coordinates: { lat: 0, lng: 0 } },
  // Bars
  { name: "Basement Cocktail Bar", description: "Speakeasy vibes, unique drinks", category: "Bar", coordinates: { lat: 0, lng: 0 } },
  { name: "Craft Beer Pub", description: "Local breweries & trivia night", category: "Pub", coordinates: { lat: 0, lng: 0 } },
  { name: "Rooftop with a View", description: "Drinks under the stars", category: "Bar", coordinates: { lat: 0, lng: 0 } },
  { name: "Natural Wine Bar", description: "Natural wines & charcuterie", category: "Wine Bar", coordinates: { lat: 0, lng: 0 } },
  { name: "Jazz Club", description: "Live music, cocktails, cozy atmosphere", category: "Music", coordinates: { lat: 0, lng: 0 } },
  // Nature
  { name: "Nature Reserve", description: "Hiking & birdsong", category: "Hiking", coordinates: { lat: 0, lng: 0 } },
  { name: "Secret Beach", description: "Hidden swimming spot without crowds", category: "Swimming", coordinates: { lat: 0, lng: 0 } },
  { name: "Observation Tower", description: "Panoramic views over the landscape", category: "Views", coordinates: { lat: 0, lng: 0 } },
  { name: "Forest Walk", description: "Mushrooms & berries in season", category: "Nature", coordinates: { lat: 0, lng: 0 } },
  { name: "Kayak Adventure", description: "Paddle among islands & coves", category: "Activity", coordinates: { lat: 0, lng: 0 } },
  { name: "Lake Swimming", description: "Crystal clear freshwater lake", category: "Swimming", coordinates: { lat: 0, lng: 0 } },
  { name: "Northern Lights Spot", description: "Best viewing away from city lights", category: "Nature", coordinates: { lat: 0, lng: 0 } },
]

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

function generateResults(baseCoords: { lat: number; lng: number }): SearchResultItem[] {
  // Shuffle and pick 4-5 random items
  const shuffled = [...activities].sort(() => Math.random() - 0.5).slice(0, 5)
  
  // Add randomized coordinates near the base location
  return shuffled.map(item => ({
    ...item,
    coordinates: {
      lat: baseCoords.lat + (Math.random() - 0.5) * 0.04,
      lng: baseCoords.lng + (Math.random() - 0.5) * 0.04,
    }
  }))
}

interface AdventureSearchProps {
  userCoordinates: Coordinates | null
  locationLoading: boolean
  cityName: string | null
}

export function AdventureSearch({ userCoordinates, locationLoading, cityName }: AdventureSearchProps) {
  const [query, setQuery] = useState("")
  const [result, setResult] = useState<SearchResult | null>(null)
  const [isSearching, setIsSearching] = useState(false)

  const handleExplore = () => {
    setIsSearching(true)
    
    setTimeout(() => {
      const detectedCity = detectCity(query)
      
      // Determine base coordinates - always have a fallback
      let baseCoords: { lat: number; lng: number }
      let locationName: string
      
      if (detectedCity) {
        // User typed a city name - use that
        baseCoords = { lat: detectedCity.lat, lng: detectedCity.lng }
        locationName = detectedCity.name
      } else if (userCoordinates) {
        // User has location enabled - use their coordinates
        baseCoords = { lat: userCoordinates.latitude, lng: userCoordinates.longitude }
        locationName = cityName || "your area"
      } else {
        // No city typed and no location - default to Stockholm
        baseCoords = { lat: DEFAULT_LOCATION.lat, lng: DEFAULT_LOCATION.lng }
        locationName = DEFAULT_LOCATION.name
      }
      
      const items = generateResults(baseCoords)
      
      // Sort by distance if we have user coordinates
      if (userCoordinates) {
        items.sort((a, b) => {
          const distA = calculateDistance(userCoordinates.latitude, userCoordinates.longitude, a.coordinates.lat, a.coordinates.lng)
          const distB = calculateDistance(userCoordinates.latitude, userCoordinates.longitude, b.coordinates.lat, b.coordinates.lng)
          return distA - distB
        })
      }
      
      setResult({
        title: locationName ? `Things to do in ${locationName}` : "Things to do nearby",
        items,
        followUp: "Click Explore again for more spontaneous ideas!",
        location: locationName || undefined,
      })
      
      setIsSearching(false)
    }, 400)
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
          Try typing any city or activity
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
            disabled={isSearching}
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-6 gap-2 h-11"
          >
            {isSearching ? (
              <Spinner className="h-4 w-4" />
            ) : (
              <Sparkles className="h-4 w-4" />
            )}
            Explore
          </Button>
        </div>

        {locationLoading && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Spinner className="h-3 w-3" />
            <span>Finding your location for distance info...</span>
          </div>
        )}

        {!locationLoading && userCoordinates && (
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
                      <div className="flex items-start gap-3">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-primary/10 text-primary text-xs font-bold">{index + 1}</span>
                        <div className="space-y-0.5">
                          <span className="font-semibold text-foreground">{item.name}</span>
                          <p className="text-sm text-muted-foreground">{item.description}</p>
                          <span className="inline-block text-xs text-primary bg-primary/10 px-2 py-0.5 rounded-md mt-1">{item.category}</span>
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
