"use client"

import { useState, useEffect } from "react"
import { Search, MapPin, Star, Navigation, Filter, Loader2, ChevronRight, Map, List, Coffee, UtensilsCrossed, Landmark, TreePine, ShoppingBag, ExternalLink, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

interface Place {
  id: string
  name: string
  category: string
  type: string
  description: string
  address: string | null
  latitude: number
  longitude: number
  distanceKm: number | null
  googleMapsUrl: string
  googleReviewsUrl: string
  rating: number | null
  cuisine: string | null
  openingHours: string | null
}

interface SearchResult {
  success: boolean
  error?: string
  query: string
  location?: {
    name: string
    lat: number
    lon: number
  }
  resultCount: number
  results: Place[]
  relatedSuggestions?: { label: string; query: string }[]
  suggestions?: string[]
}

const QUICK_ACTIVITIES = [
  { label: "Restaurants", icon: UtensilsCrossed, query: "restaurant" },
  { label: "Cafes", icon: Coffee, query: "cafe" },
  { label: "Museums", icon: Landmark, query: "museum" },
  { label: "Nature", icon: TreePine, query: "nature" },
  { label: "Shopping", icon: ShoppingBag, query: "shopping" },
]

const POPULAR_CITIES = [
  "Stockholm", "Gothenburg", "Malmö", "Uppsala", "Västerås", 
  "Örebro", "Linköping", "Helsingborg", "Jönköping", "Norrköping"
]

function formatDistance(km: number): string {
  if (km < 1) {
    return `${Math.round(km * 1000)} m`
  }
  return `${km.toFixed(1)} km`
}

function getCategoryIcon(category: string) {
  switch (category.toLowerCase()) {
    case "restaurant":
      return UtensilsCrossed
    case "cafe":
      return Coffee
    case "museum":
    case "attraction":
      return Landmark
    case "park":
    case "nature reserve":
    case "beach":
      return TreePine
    default:
      return MapPin
  }
}

export default function HomePage() {
  const [query, setQuery] = useState("")
  const [results, setResults] = useState<SearchResult | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [userLocation, setUserLocation] = useState<{ lat: number; lon: number } | null>(null)
  const [locationStatus, setLocationStatus] = useState<"pending" | "granted" | "denied">("pending")
  const [sortBy, setSortBy] = useState("distance")
  const [viewMode, setViewMode] = useState<"cards" | "list">("cards")

  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lon: position.coords.longitude,
          })
          setLocationStatus("granted")
        },
        () => {
          setLocationStatus("denied")
        },
        { timeout: 10000, enableHighAccuracy: false }
      )
    } else {
      setLocationStatus("denied")
    }
  }, [])

  const handleSearch = async (searchQuery?: string) => {
    const q = searchQuery || query
    if (!q.trim()) return

    setIsLoading(true)
    setResults(null)

    try {
      const params = new URLSearchParams({ q, sort: sortBy })
      if (userLocation) {
        params.set("lat", userLocation.lat.toString())
        params.set("lon", userLocation.lon.toString())
      }

      const res = await fetch(`/api/places?${params}`)
      const data: SearchResult = await res.json()
      setResults(data)
    } catch {
      setResults({
        success: false,
        error: "Something went wrong. Please try again.",
        query: q,
        resultCount: 0,
        results: [],
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleQuickActivity = (activity: string) => {
    if (userLocation) {
      setQuery(activity)
      handleSearch(activity)
    } else {
      setQuery(`${activity} in Stockholm`)
      handleSearch(`${activity} in Stockholm`)
    }
  }

  const handleCityClick = (city: string) => {
    setQuery(city)
    handleSearch(city)
  }

  const clearSearch = () => {
    setQuery("")
    setResults(null)
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
        <div className="mx-auto max-w-6xl px-4 py-3">
          <div className="flex items-center justify-between">
            <button onClick={clearSearch} className="flex items-center gap-2.5 hover:opacity-80 transition-opacity">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold text-sm">
                SE
              </div>
              <div className="hidden sm:block">
                <h1 className="text-base font-semibold text-foreground leading-tight">Visit Sweden</h1>
                <p className="text-xs text-muted-foreground">Discover places across Sweden</p>
              </div>
            </button>
            
            <div className="flex items-center gap-3">
              {locationStatus === "granted" && (
                <div className="hidden sm:flex items-center gap-1.5 text-sm text-muted-foreground bg-secondary/50 px-3 py-1.5 rounded-full">
                  <Navigation className="h-3.5 w-3.5 text-primary" />
                  <span>Location active</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="border-b border-border bg-gradient-to-b from-secondary/30 to-background py-10 md:py-16">
        <div className="mx-auto max-w-2xl px-4 text-center">
          <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl md:text-4xl text-balance">
            Explore Sweden
          </h2>
          <p className="mt-3 text-base text-muted-foreground text-balance">
            Find restaurants, attractions, and activities across all of Sweden
          </p>

          {/* Search Box */}
          <div className="mt-8">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground pointer-events-none" />
                <Input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                  placeholder="Enter a city or activity..."
                  className="h-12 sm:h-14 pl-12 pr-10 text-base bg-card border-border shadow-sm"
                />
                {query && (
                  <button 
                    onClick={() => setQuery("")}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
              <Button
                onClick={() => handleSearch()}
                disabled={isLoading || !query.trim()}
                className="h-12 sm:h-14 px-6 sm:px-8 text-base font-medium"
              >
                {isLoading ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : (
                  "Search"
                )}
              </Button>
            </div>

            {/* Quick Activities */}
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              {QUICK_ACTIVITIES.map((activity) => (
                <Button
                  key={activity.query}
                  variant="outline"
                  size="sm"
                  onClick={() => handleQuickActivity(activity.query)}
                  className="gap-1.5 text-sm"
                >
                  <activity.icon className="h-4 w-4" />
                  {activity.label}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Results Section */}
      <main className="flex-1 mx-auto w-full max-w-6xl px-4 py-8">
        {!results && !isLoading && (
          <div className="space-y-8">
            {/* Popular Cities */}
            <section>
              <h3 className="text-base font-semibold text-foreground mb-4">Popular Cities</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 sm:gap-3">
                {POPULAR_CITIES.map((city) => (
                  <Button
                    key={city}
                    variant="outline"
                    className="justify-start gap-2 h-auto py-2.5 text-sm"
                    onClick={() => handleCityClick(city)}
                  >
                    <MapPin className="h-4 w-4 text-primary shrink-0" />
                    <span className="truncate">{city}</span>
                  </Button>
                ))}
              </div>
            </section>

            {/* Location Info */}
            {locationStatus === "denied" && (
              <Card className="border-border bg-secondary/20">
                <CardContent className="py-6 text-center">
                  <Navigation className="h-8 w-8 mx-auto text-muted-foreground mb-3" />
                  <p className="text-sm text-muted-foreground max-w-md mx-auto">
                    Enable location services to find activities near you and see distances, or search for a city above.
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        )}

        {isLoading && (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="h-10 w-10 animate-spin text-primary" />
            <p className="mt-4 text-muted-foreground">Searching for places...</p>
          </div>
        )}

        {results && (
          <div className="space-y-6">
            {/* Results Header */}
            {results.success && results.location && (
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h3 className="text-lg font-semibold text-foreground">
                    {results.resultCount} places in {results.location.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {userLocation ? "Distances from your location" : `Distances from ${results.location.name} center`}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Select value={sortBy} onValueChange={(val) => { setSortBy(val); handleSearch(); }}>
                    <SelectTrigger className="w-[130px] h-9">
                      <Filter className="h-4 w-4 mr-1.5" />
                      <SelectValue placeholder="Sort" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="distance">Distance</SelectItem>
                      <SelectItem value="rating">Rating</SelectItem>
                    </SelectContent>
                  </Select>
                  <div className="flex border border-border rounded-md overflow-hidden">
                    <Button
                      variant={viewMode === "cards" ? "secondary" : "ghost"}
                      size="sm"
                      onClick={() => setViewMode("cards")}
                      className="rounded-none h-9 px-3"
                    >
                      <List className="h-4 w-4" />
                    </Button>
                    <Button
                      variant={viewMode === "list" ? "secondary" : "ghost"}
                      size="sm"
                      onClick={() => setViewMode("list")}
                      className="rounded-none h-9 px-3"
                    >
                      <Map className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {/* Error State */}
            {!results.success && (
              <Card className="border-border">
                <CardContent className="py-10 text-center">
                  <p className="text-base text-foreground mb-2">{results.error}</p>
                  {results.suggestions && (
                    <div className="mt-4">
                      <p className="text-sm text-muted-foreground mb-3">Try one of these cities:</p>
                      <div className="flex flex-wrap justify-center gap-2">
                        {results.suggestions.map((city) => (
                          <Button
                            key={city}
                            variant="outline"
                            size="sm"
                            onClick={() => handleCityClick(city)}
                          >
                            {city}
                          </Button>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}

            {/* Results Grid */}
            {results.success && results.results.length > 0 && (
              <div className={viewMode === "cards" 
                ? "grid gap-4 sm:grid-cols-2 lg:grid-cols-3" 
                : "space-y-3"
              }>
                {results.results.map((place) => {
                  const CategoryIcon = getCategoryIcon(place.category)
                  
                  return (
                    <Card key={place.id} className="border-border hover:border-primary/40 hover:shadow-md transition-all">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-start gap-3 flex-1 min-w-0">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-secondary-foreground">
                              <CategoryIcon className="h-5 w-5" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <h4 className="font-semibold text-foreground truncate">{place.name}</h4>
                              <div className="flex items-center gap-2 mt-1 flex-wrap">
                                <Badge variant="secondary" className="text-xs">
                                  {place.category}
                                </Badge>
                                {place.rating && (
                                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                                    <Star className="h-3 w-3 fill-accent text-accent" />
                                    {place.rating}
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                          {place.distanceKm !== null && (
                            <span className="shrink-0 text-sm font-medium text-primary bg-primary/10 px-2 py-0.5 rounded">
                              {formatDistance(place.distanceKm)}
                            </span>
                          )}
                        </div>
                        
                        <p className="mt-3 text-sm text-muted-foreground line-clamp-2">
                          {place.description}
                        </p>
                        
                        {place.address && (
                          <p className="mt-2 text-xs text-muted-foreground flex items-start gap-1">
                            <MapPin className="h-3 w-3 mt-0.5 shrink-0" />
                            <span className="line-clamp-1">{place.address}</span>
                          </p>
                        )}
                        
                        <div className="mt-4 flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            asChild
                            className="flex-1 h-9"
                          >
                            <a
                              href={place.googleMapsUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <Map className="h-4 w-4 mr-1.5" />
                              View on map
                            </a>
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            asChild
                            className="flex-1 h-9"
                          >
                            <a
                              href={place.googleReviewsUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <Star className="h-4 w-4 mr-1.5" />
                              Read reviews
                            </a>
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            )}

            {/* No Results */}
            {results.success && results.results.length === 0 && (
              <Card className="border-border">
                <CardContent className="py-10 text-center">
                  <MapPin className="h-10 w-10 mx-auto text-muted-foreground mb-3" />
                  <p className="text-base text-foreground mb-2">No places found</p>
                  <p className="text-sm text-muted-foreground max-w-md mx-auto">
                    Try a different search term or explore a nearby city.
                  </p>
                  <div className="mt-4 flex flex-wrap justify-center gap-2">
                    {POPULAR_CITIES.slice(0, 5).map((city) => (
                      <Button
                        key={city}
                        variant="outline"
                        size="sm"
                        onClick={() => handleCityClick(city)}
                      >
                        {city}
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Related Suggestions */}
            {results.success && results.relatedSuggestions && results.relatedSuggestions.length > 0 && (
              <section className="pt-6 border-t border-border">
                <h4 className="text-sm font-medium text-muted-foreground mb-3">Show more recommendations</h4>
                <div className="flex flex-wrap gap-2">
                  {results.relatedSuggestions.map((suggestion) => (
                    <Button
                      key={suggestion.query}
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setQuery(suggestion.query)
                        handleSearch(suggestion.query)
                      }}
                      className="gap-1"
                    >
                      {suggestion.label}
                      <ChevronRight className="h-3 w-3" />
                    </Button>
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card mt-auto">
        <div className="mx-auto max-w-6xl px-4 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-muted-foreground">
            <p>Visit Sweden - Your guide to Swedish cities and activities</p>
            <p className="text-xs">Data from OpenStreetMap contributors</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
