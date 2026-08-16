import { ReactNode } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

interface ContactLayoutProps {
  children: ReactNode
}

export function ContactLayout({ children }: ContactLayoutProps) {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="flex-1 py-12">
        {children}
      </main>
      <Footer />
    </div>
  )
}