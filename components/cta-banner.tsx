import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CtaBanner() {
  return (
    <Card className="bg-primary border-0 overflow-hidden relative">
      {/* Swedish cross pattern subtle overlay */}
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23000' fill-opacity='1'%3E%3Cpath d='M18 0h4v40h-4zM0 18h40v4H0z'/%3E%3C/g%3E%3C/svg%3E")`,
      }} />
      <CardContent className="relative flex flex-col sm:flex-row items-center justify-between gap-4 p-6">
        <div className="text-primary-foreground text-center sm:text-left">
          <p className="font-bold text-lg">Want travelers to discover your place?</p>
          <p className="text-primary-foreground/70 text-sm">Become a featured destination in Sweden</p>
        </div>
        <Button variant="secondary" className="bg-background text-foreground hover:bg-background/90 gap-2 font-semibold">
          Get Featured
          <ArrowRight className="h-4 w-4" />
        </Button>
      </CardContent>
    </Card>
  )
}
