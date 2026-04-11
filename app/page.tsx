"use client"

import { Utensils, Coffee, Landmark, MapPin, TreePine, Camera, Waves } from "lucide-react"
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
  googleUrl: string
}

// Real Swedish hidden gems
const stockholmGems: HiddenGem[] = [
  {
    icon: Coffee,
    title: "Café Saturnus",
    description: "Famous for Stockholm's largest cinnamon buns",
    category: "Fika",
    coordinates: { lat: 59.3420, lng: 18.0743 },
    googleUrl: "https://www.google.com/maps/search/Café+Saturnus+Stockholm+Sweden",
  },
  {
    icon: Landmark,
    title: "Monteliusvägen",
    description: "Scenic cliffside walk with panoramic city views",
    category: "Views",
    coordinates: { lat: 59.3203, lng: 18.0591 },
    googleUrl: "https://www.google.com/maps/search/Monteliusvägen+Stockholm+Sweden",
  },
  {
    icon: Utensils,
    title: "Pelikan",
    description: "Iconic Swedish tavern serving husmanskost since 1904",
    category: "Restaurant",
    coordinates: { lat: 59.3148, lng: 18.0758 },
    googleUrl: "https://www.google.com/maps/search/Pelikan+Restaurant+Stockholm+Sweden",
  },
  {
    icon: TreePine,
    title: "Tyresta National Park",
    description: "Ancient forest just 20 minutes from the city",
    category: "Nature",
    coordinates: { lat: 59.1750, lng: 18.2500 },
    googleUrl: "https://www.google.com/maps/search/Tyresta+National+Park+Sweden",
  },
  {
    icon: Camera,
    title: "Fotografiska",
    description: "World-class photography museum with rooftop views",
    category: "Museum",
    coordinates: { lat: 59.3178, lng: 18.0856 },
    googleUrl: "https://www.google.com/maps/search/Fotografiska+Stockholm+Sweden",
  },
  {
    icon: Waves,
    title: "Hellasgården",
    description: "Lakeside sauna and nature reserve for swimming",
    category: "Wellness",
    coordinates: { lat: 59.2864, lng: 18.1650 },
    googleUrl: "https://www.google.com/maps/search/Hellasgården+Stockholm+Sweden",
  },
]

const gothenburgGems: HiddenGem[] = [
  {
    icon: Coffee,
    title: "Da Matteo",
    description: "Award-winning specialty coffee roasters",
    category: "Coffee",
    coordinates: { lat: 57.7033, lng: 11.9641 },
    googleUrl: "https://www.google.com/maps/search/Da+Matteo+Gothenburg+Sweden",
  },
  {
    icon: Landmark,
    title: "Haga",
    description: "Charming historic neighborhood with wooden houses",
    category: "History",
    coordinates: { lat: 57.6983, lng: 11.9538 },
    googleUrl: "https://www.google.com/maps/search/Haga+Gothenburg+Sweden",
  },
  {
    icon: Utensils,
    title: "Feskekôrka",
    description: "Iconic fish market shaped like a church",
    category: "Seafood",
    coordinates: { lat: 57.6996, lng: 11.9549 },
    googleUrl: "https://www.google.com/maps/search/Feskekôrka+Gothenburg+Sweden",
  },
]

const malmoGems: HiddenGem[] = [
  {
    icon: Waves,
    title: "Ribersborgs Kallbadhus",
    description: "Historic ocean bathhouse with sauna",
    category: "Wellness",
    coordinates: { lat: 55.6086, lng: 12.9587 },
    googleUrl: "https://www.google.com/maps/search/Ribersborgs+Kallbadhus+Malmö+Sweden",
  },
  {
    icon: Landmark,
    title: "Turning Torso",
    description: "Iconic twisted skyscraper viewpoint",
    category: "Views",
    coordinates: { lat: 55.6129, lng: 12.9756 },
    googleUrl: "https://www.google.com/maps/search/Turning+Torso+Malmö+Sweden",
  },
  {
    icon: Coffee,
    title: "Lilla Kafferosteriet",
    description: "Tiny specialty coffee roastery gem",
    category: "Coffee",
    coordinates: { lat: 55.6047, lng: 13.0015 },
    googleUrl: "https://www.google.com/maps/search/Lilla+Kafferosteriet+Malmö+Sweden",
  },
]

function getGemsForLocation(userCoords: Coordinates | null, cityName: string | null) {
  let baseGems = stockholmGems // Default to Stockholm
  
  if (cityName) {
    const lower = cityName.toLowerCase()
    if (lower.includes("göteborg") || lower.includes("gothenburg")) {
      baseGems = gothenburgGems
    } else if (lower.includes("malmö") || lower.includes("malmo")) {
      baseGems = malmoGems
    }
  }
  
  if (!userCoords) return baseGems.slice(0, 3)
  
  return baseGems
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
  const gems = getGemsForLocation(coordinates, cityName)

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
              {coordinates ? "Hidden Gems Near You" : "Popular Hidden Gems"}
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
                googleUrl={gem.googleUrl}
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
