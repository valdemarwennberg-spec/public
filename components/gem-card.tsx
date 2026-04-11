import { Card, CardContent } from "@/components/ui/card"
import { MapPin, ExternalLink, Star } from "lucide-react"
import type { LucideIcon } from "lucide-react"

interface GemCardProps {
  icon: LucideIcon
  title: string
  description: string
  distance?: string
  category?: string
  googleUrl?: string
}

export function GemCard({ icon: Icon, title, description, distance, category, googleUrl }: GemCardProps) {
  return (
    <Card className="border-border bg-card hover:border-primary/30 transition-all duration-200 group overflow-hidden">
      <CardContent className="flex flex-col gap-3 p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
            <Icon className="h-5 w-5" />
          </div>
          {distance && (
            <div className="flex items-center gap-1 text-xs text-muted-foreground bg-muted px-2 py-1 rounded-md">
              <MapPin className="h-3 w-3" />
              {distance}
            </div>
          )}
        </div>
        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">{title}</h3>
            {googleUrl && (
              <a
                href={googleUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs text-primary hover:text-primary/80 transition-colors"
                onClick={(e) => e.stopPropagation()}
              >
                <Star className="h-3 w-3" />
                <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
          {category && (
            <span className="inline-block mt-2 text-xs font-medium text-primary bg-primary/10 px-2.5 py-1 rounded-md">
              {category}
            </span>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
