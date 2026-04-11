"use client"

import { useState } from "react"
import { Search, Compass, MapPin, Sparkles, Shuffle, ExternalLink, Star, Loader2 } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import type { Coordinates } from "@/hooks/use-location"
import type { SearchItem } from "@/lib/parse-search-intent"

// Extended item with distance
interface PlaceItem extends SearchItem {
  distanceKm?: number
}

interface SearchResult {
  title: string
  items: PlaceItem[]
  center: { lat: number; lng: number; name: string }
}

interface AdventureSearchProps {
  userCoordinates: Coordinates | null
  locationLoading: boolean
  cityName: string | null
}

function getGoogleMapsUrl(item: PlaceItem): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.name + ", " + item.city + ", Sweden")}`
}

function formatDistance(km: number): string {
  if (km < 1) return `${Math.round(km * 1000)}m`
  return `${km.toFixed(1)}km`
}

export function AdventureSearch({ userCoordinates, cityName }: AdventureSearchProps) {
  const [query, setQuery] = useState("")
  const [result, setResult] = useState<SearchResult | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchPlaces = async (shuffle = false) => {
    setIsLoading(true)
    setError(null)

    try {
      const params = new URLSearchParams()
      params.set("q", query)
      if (shuffle) params.set("shuffle", "true")
      if (userCoordinates) {
        params.set("lat", userCoordinates.latitude.toString())
        params.set("lng", userCoordinates.longitude.toString())
      }

      const res = await fetch(`/api/discover?${params.toString()}`)
      const data = await res.json()

      if (!data.success) {
        throw new Error(data.error || "Failed to fetch places")
      }

      // Create contextual title
      let title = `Discover ${data.center.name}`
      if (data.mode === "food") {
        title = `Places to eat near ${data.center.name}`
      } else if (data.mode === "activity") {
        title = `Activities near ${data.center.name}`
      }

      setResult({
        title,
        items: data.items,
        center: data.center,
      })
    } catch (err) {
      console.error("Search error:", err)
      setError("Could not fetch places. Try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleExplore = () => fetchPlaces(false)
  const handleShuffle = () => fetchPlaces(true)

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
              placeholder="Kristinehamn lunch, Arvika museum, Trosa cafe..."
              className="pl-10 bg-input border-border h-11"
            />
          </div>
          <Button
            onClick={handleExplore}
            disabled={isLoading}
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-6 gap-2 h-11"
          >
            {isLoading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Sparkles className="h-4 w-4" />
            )}
            Explore
          </Button>
        </div>

        {userCoordinates && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="h-3 w-3 text-primary" />
            <span>Your location detected - search nearby or type any Swedish city</span>
          </div>
        )}

        {error && (
          <div className="text-sm text-destructive bg-destructive/10 p-3 rounded-md">
            {error}
          </div>
        )}

        {result && !isLoading && (
          <div className="rounded-lg bg-muted border border-border p-5 space-y-4 animate-in fade-in-50 slide-in-from-bottom-2 duration-300">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-foreground flex items-center gap-2">
                <span className="text-primary">&#10022;</span>
                {result.title}
              </h3>
              {result.items.length > 0 && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleShuffle}
                  disabled={isLoading}
                  className="text-muted-foreground hover:text-primary hover:border-primary h-8 px-3"
                >
                  <Shuffle className="h-3 w-3 mr-1.5" />
                  Randomize
                </Button>
              )}
            </div>
            
            {result.items.length > 0 ? (
              <ul className="space-y-3">
                {result.items.map((item, index) => {
                  const googleUrl = getGoogleMapsUrl(item)

                  return (
                    <li key={item.id} className="flex items-start justify-between gap-3 p-3 rounded-md bg-card border border-border hover:border-primary/30 transition-colors">
                      <div className="flex items-start gap-3 flex-1 min-w-0">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-primary/10 text-primary text-xs font-bold">{index + 1}</span>
                        <div className="space-y-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <a
                              href={item.googleUrl || googleUrl}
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
                              href={item.googleUrl || googleUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors"
                            >
                              <span>Google Maps</span>
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          </div>
                          <p className="text-sm text-muted-foreground">{item.description}</p>
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="inline-block text-xs text-primary bg-primary/10 px-2 py-0.5 rounded-md capitalize">{item.type}</span>
                            {item.categories && item.categories.slice(0, 2).map(cat => (
                              <span key={cat} className="inline-block text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-md">{cat}</span>
                            ))}
                          </div>
                        </div>
                      </div>
                      {item.distanceKm != null && (
                        <span className="shrink-0 text-xs text-muted-foreground bg-muted px-2 py-1 rounded-md flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {formatDistance(item.distanceKm)}
                        </span>
                      )}
                    </li>
                  )
                })}
              </ul>
            ) : (
              <p className="text-muted-foreground text-center py-4">
                No places found. Try a different search term or city.
              </p>
            )}
            
            {result.items.length > 0 && (
              <p className="text-sm text-muted-foreground flex items-center gap-2 border-t border-border pt-4">
                <Sparkles className="h-4 w-4 text-primary" />
                Click Randomize for more ideas or try a different search!
              </p>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
