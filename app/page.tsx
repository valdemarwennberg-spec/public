"use client"

import { Utensils, Coffee, Sunset, MapPin, TreePine, ShoppingBag, Mountain, Waves } from "lucide-react"
import { AdventureSearch } from "@/components/adventure-search"
import { GemCard } from "@/components/gem-card"
import { CtaBanner } from "@/components/cta-banner"
import { Spinner } from "@/components/ui/spinner"
import { useLocation, calculateDistance, formatDistance, type Coordinates } from "@/hooks/use-location"

interface HiddenGem {
  icon: typeof Utensils
  title: string
  description: string
  category: string
  coordinates: { lat: number; lng: number }
}

const baseHiddenGems: HiddenGem[] = [
  {
    icon: Coffee,
    title: "Forest Trail Cafe",
    description: "Cozy fika spot with homemade cinnamon buns",
    category: "Fika",
    coordinates: { lat: 59.3293, lng: 18.0686 },
  },
  {
    icon: Sunset,
    title: "Sunset Cliffs",
    description: "Best archipelago views at golden hour",
    category: "Views",
    coordinates: { lat: 59.3500, lng: 18.1200 },
  },
  {
    icon: Utensils,
    title: "Neighborhood Tavern",
    description: "Classic Swedish husmanskost with local ingredients",
    category: "Restaurant",
    coordinates: { lat: 59.3100, lng: 18.0500 },
  },
  {
    icon: TreePine,
    title: "Secret Forest Path",
    description: "Nature walk away from the tourist crowds",
    category: "Nature",
    coordinates: { lat: 59.3400, lng: 18.0300 },
  },
  {
    icon: ShoppingBag,
    title: "Hidden Flea Market",
    description: "Vintage finds & local crafts",
    category: "Shopping",
    coordinates: { lat: 59.3200, lng: 18.0700 },
  },
  {
    icon: Mountain,
    title: "Viewpoint Hill",
    description: "Panoramic views over the entire city",
    category: "Views",
    coordinates: { lat: 59.3600, lng: 18.0400 },
  },
  {
    icon: Waves,
    title: "Secret Swimming Rock",
    description: "Hidden bathing spot with crystal clear water",
    category: "Swimming",
    coordinates: { lat: 59.3350, lng: 18.1500 },
  },
]

function getGemsWithDistance(gems: HiddenGem[], userCoords: Coordinates | null) {
  if (!userCoords) return gems.slice(0, 3)
  
  const adjustedGems = gems.map(gem => ({
    ...gem,
    coordinates: {
      lat: userCoords.latitude + (Math.random() - 0.5) * 0.04,
      lng: userCoords.longitude + (Math.random() - 0.5) * 0.04,
    }
  }))
  
  return adjustedGems
    .map(gem => ({
      ...gem,
      distance: calculateDistance(
        userCoords.latitude,
        userCoords.longitude,
        gem.coordinates.lat,
        gem.coordinates.lng
      )
    }))
    .sort((a, b) => a.distance - b.distance)
    .slice(0, 3)
}

// Swedish flag cross SVG component
function SwedishCross({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 10" className={className} aria-label="Swedish flag">
      <rect width="16" height="10" fill="#006AA7" />
      <rect x="5" width="2" height="10" fill="#FECC00" />
      <rect y="4" width="16" height="2" fill="#FECC00" />
    </svg>
  )
}

export default function WanderAI() {
  const { coordinates, loading, cityName } = useLocation()
  const gems = getGemsWithDistance(baseHiddenGems, coordinates)

  return (
    <div className="min-h-screen bg-background">
      {/* Swedish flag-inspired header bar */}
      <div className="h-1.5 bg-[#006AA7] relative overflow-hidden">
        <div className="absolute inset-y-0 left-1/4 w-1 bg-[#FECC00]" />
        <div className="absolute inset-y-0 right-1/4 w-1 bg-[#FECC00]" />
      </div>
      
      {/* Hero Header */}
      <header className="relative overflow-hidden bg-gradient-to-b from-card to-background px-4 py-16 sm:py-20">
        {/* Subtle Nordic pattern overlay */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23FECC00' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
        
        <div className="relative mx-auto max-w-3xl text-center space-y-6">
          {/* Logo with Swedish elements */}
          <div className="flex flex-col items-center gap-4">
            <div className="flex items-center gap-3">
              <SwedishCross className="h-8 w-12 rounded-sm shadow-lg" />
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground">
                Wander<span className="text-primary">.</span>
              </h1>
            </div>
            <p className="text-sm font-medium tracking-widest uppercase text-primary">
              Discover Sweden
            </p>
          </div>
          
          <p className="text-lg text-muted-foreground max-w-xl mx-auto text-balance leading-relaxed">
            Find hidden gems, spontaneous adventures & local favorites across Sweden
          </p>
          
          {cityName ? (
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-border text-sm">
              <MapPin className="h-4 w-4 text-primary" />
              <span>Exploring near <span className="text-primary font-semibold">{cityName}</span></span>
            </div>
          ) : loading ? (
            <div className="flex items-center justify-center gap-2 text-muted-foreground">
              <Spinner className="h-4 w-4" />
              <span className="text-sm">Getting your location for distance info...</span>
            </div>
          ) : (
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-border text-sm text-muted-foreground">
              <MapPin className="h-4 w-4" />
              <span>Type any Swedish city to explore</span>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-3xl px-4 py-8 space-y-12">
        {/* Adventure Search */}
        <AdventureSearch 
          userCoordinates={coordinates} 
          locationLoading={loading}
          cityName={cityName}
        />

        {/* Hidden Gems Section */}
        <section className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="h-px flex-1 bg-border" />
            <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
              <span className="text-primary text-xl">&#10022;</span>
              {coordinates ? "Hidden Gems Near You" : "Hidden Gems to Discover"}
            </h2>
            <div className="h-px flex-1 bg-border" />
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {gems.map((gem) => (
              <GemCard
                key={gem.title}
                icon={gem.icon}
                title={gem.title}
                description={gem.description}
                category={gem.category}
                distance={coordinates && 'distance' in gem ? formatDistance(gem.distance as number) : undefined}
              />
            ))}
          </div>
        </section>

        {/* CTA Banner */}
        <CtaBanner />
      </main>

      {/* Footer */}
      <footer className="mt-12 border-t border-border bg-card/50">
        <div className="mx-auto max-w-3xl px-4 py-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <SwedishCross className="h-4 w-6 rounded-sm" />
              <span>Made with love for travelers exploring Sweden</span>
            </div>
            <p className="text-xs">Discover the magic of Scandinavia</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
