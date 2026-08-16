import { ReactNode } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

interface FaqLayoutProps {
  children: ReactNode
}

export function FaqLayout({ children }: FaqLayoutProps) {
  return (
    <div className="min-h-screen bg-muted/30">
      <Navigation />
      <main className="flex-1 py-16">
        {children}
      </main>
      <Footer />
    </div>
  )
}