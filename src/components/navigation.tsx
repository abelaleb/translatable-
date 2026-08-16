import { Link, useLocation, useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Globe, Menu, X, ChevronDown, User, LogOut } from "lucide-react"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ThemeToggle } from "@/components/theme-toggle"
import { cn } from "@/lib/utils"
import { useAuth } from "@/context/AuthContext"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useToast } from "@/hooks/use-toast"

const navigation = [
  {
    name: "Services",
    href: "/services",
    subPages: [
      {
        title: "Translation Services",
        href: "/services/translation-services",
        sections: [
          { name: "App Translation", id: "app-translation" },
          { name: "Back Translation", id: "back-translation" },
          { name: "Desktop Publishing", id: "desktop-publishing" },
          { name: "Machine Translation", id: "machine-translation" },
          { name: "Proofreading", id: "proofreading" },
          { name: "Website Translation", id: "website-translation" },
          { name: "CMS Translation", id: "cms-translation" },
        ],
      },
      {
        title: "Interpretation Services",
        href: "/services/interpretation-services",
        sections: [
          { name: "Remote Video Interpretation", id: "remote-video" },
          { name: "Phone Interpretation", id: "phone" },
          { name: "Conference Interpretation", id: "conference" },
          { name: "Consecutive Interpretation", id: "consecutive" },
          { name: "Court Interpreting", id: "court" },
          { name: "Police Interpreting", id: "police" },
          { name: "NHS Interpreting Service", id: "nhs" },
        ],
      },
      {
        title: "Audio Visual Services",
        href: "/services/audio-visual-services",
        sections: [
          { name: "Subtitling", id: "subtitling" },
          { name: "Voice-over", id: "voice-over" },
          { name: "Dubbing", id: "dubbing" },
        ],
      },
      {
        title: "Transcription Services",
        href: "/services/transcription-services",
        sections: [
          { name: "Financial Transcription", id: "financial" },
          { name: "Insurance Transcription", id: "insurance" },
          { name: "Legal Transcription", id: "legal" },
          { name: "Media Transcription", id: "media" },
          { name: "Medical Transcription", id: "medical" },
          { name: "Public Sector Transcription", id: "public-sector" },
        ],
      },
      {
        title: "Legal & Certification Services",
        href: "/services/legal-certification-services",
        sections: [
          { name: "Notarised Translation", id: "notarised" },
          { name: "Certified Translation", id: "certified" },
          { name: "Apostille Translation", id: "apostille" },
          { name: "Patent Filing", id: "patent" },
        ],
      },
    ],
  },
  { name: "About", href: "/about" },
  { name: "Pricing", href: "/pricing" },
  { name: "FAQ", href: "/faq" },
  { name: "Careers", href: "/careers" },
  { name: "Contact", href: "/contact" },
]

export function Navigation({ children }: { children: React.ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false)
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false)
  const location = useLocation()
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const { toast } = useToast()

  const handleLogout = async () => {
    try {
      await logout()
      toast({
        title: "Logged out",
        description: "You have been successfully logged out.",
      })
      navigate("/")
    } catch (error) {
      toast({
        title: "Logout failed",
        description: error instanceof Error ? error.message : "An error occurred. Please try again.",
        variant: "destructive",
      })
    }
  }

  return (
    <div>
      <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-background border-b border-border">
        <nav className="mx-auto flex max-w-7xl items-center justify-between p-4 lg:px-8" aria-label="Global">
          <div className="flex lg:flex-1">
            <Link to="/" className="-m-1.5 p-1.5 flex items-center gap-2 max-w-[200px] sm:max-w-[250px] md:max-w-none">
              <Globe className="h-8 w-8 text-primary flex-shrink-0" />
              <span className="font-bold text-sm sm:text-base md:text-lg lg:text-xl text-foreground leading-tight">
                <span className="hidden sm:inline">GlobalSpeak language Solutions</span>
                <span className="sm:hidden">GlobalSpeak</span>
              </span>
            </Link>
          </div>
          <div className="flex lg:hidden">
            <button
              type="button"
              className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-foreground"
              onClick={() => setMobileMenuOpen(true)}
            >
              <span className="sr-only">Open main menu</span>
              <Menu className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
          <div className="hidden lg:flex lg:gap-x-8">
            {navigation.map((item) =>
              item.subPages ? (
                <motion.div
                  key={item.name}
                  className="relative"
                  onMouseEnter={() => setServicesDropdownOpen(true)}
                  onMouseLeave={() => setServicesDropdownOpen(false)}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                  >
                    <Link
                      to={item.href}
                      className={cn(
                        "flex items-center gap-1 text-sm font-medium transition-colors",
                        location.pathname === item.href ||
                        item.subPages.some(
                          (page) => location.pathname === page.href || location.pathname.startsWith(page.href)
                        )
                          ? "text-foreground"
                          : "text-muted-foreground hover:text-foreground"
                      )}
                    >
                      {item.name}
                      <motion.div
                        animate={{ rotate: servicesDropdownOpen ? 180 : 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                      >
                        <ChevronDown className="h-4 w-4" />
                      </motion.div>
                    </Link>
                  </motion.div>
                  <AnimatePresence>
                    {servicesDropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.95 }}
                        transition={{ 
                          duration: 0.2, 
                          ease: "easeOut",
                          type: "spring",
                          stiffness: 300,
                          damping: 30
                        }}
                        className="absolute left-0 top-full mt-2 w-[800px] bg-background border border-border rounded-lg shadow-lg z-50"
                        onMouseEnter={() => setServicesDropdownOpen(true)}
                        onMouseLeave={() => setServicesDropdownOpen(false)}
                      >
                        <div className="p-6 grid grid-cols-5 gap-6">
                          {item.subPages.map((page, pageIndex) => (
                            <motion.div
                              key={page.title}
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{
                                duration: 0.3,
                                delay: pageIndex * 0.05,
                                ease: "easeOut"
                              }}
                              className="space-y-3"
                            >
                              <Link
                                to={page.href}
                                className={cn(
                                  "block font-semibold mb-3 hover:text-primary transition-colors border-b border-border pb-2",
                                  location.pathname === page.href || location.pathname.startsWith(page.href)
                                    ? "text-primary"
                                    : "text-foreground"
                                )}
                              >
                                {page.title}
                              </Link>
                              <div className="space-y-2">
                                {page.sections?.map((section, sectionIndex) => (
                                  <motion.div
                                    key={section.id}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{
                                      duration: 0.2,
                                      delay: pageIndex * 0.05 + sectionIndex * 0.02,
                                      ease: "easeOut"
                                    }}
                                  >
                                    <Link
                                      to={`${page.href}#${section.id}`}
                                      className={cn(
                                        "block text-sm transition-colors py-1",
                                        location.pathname === page.href && location.hash === `#${section.id}`
                                          ? "text-foreground font-medium"
                                          : "text-muted-foreground hover:text-foreground"
                                      )}
                                    >
                                      {section.name}
                                    </Link>
                                  </motion.div>
                                ))}
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ) : (
                <Link
                  key={item.name}
                  to={item.href}
                  className={cn(
                    "text-sm font-medium transition-colors",
                    location.pathname === item.href
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {item.name}
                </Link>
              )
            )}
          </div>
          <div className="hidden lg:flex lg:flex-1 lg:justify-end lg:gap-x-4">
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-10 w-10 rounded-full dark:text-white hover:text-primary dark:hover:text-primary">
                    <User className="h-5 w-5" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56 rounded-[12px]">
                  <DropdownMenuLabel>
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium">
                        {user.first_name && user.last_name
                          ? `${user.first_name} ${user.last_name}`
                          : user.username}
                      </p>
                      <p className="text-xs text-muted-foreground">{user.email}</p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link to="/dashboard">
                      <User className="mr-2 h-4 w-4" />
                      <span>Dashboard</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout}>
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Sign out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button variant="ghost" className="text-foreground/65 hover:text-primary p-0" asChild>
                <Link to="/login">Log in</Link>
              </Button>
            )}
            <ThemeToggle />
            <Button asChild>
              <Link to="/contact">Get Quote</Link>
            </Button>
          </div>
        </nav>

        {/* Mobile menu */}
      </header>
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden fixed inset-0 z-[100]"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-background/80 backdrop-blur-sm"
              onClick={() => setMobileMenuOpen(false)}
            />
            
            {/* Slide-in panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 right-0 z-[100] w-full overflow-y-auto bg-background sm:max-w-sm sm:ring-1 sm:ring-border"
            >
              <div className="flex items-center justify-between p-4">
                <Link to="/" className="-m-1.5 p-1.5 flex items-center gap-2 max-w-[180px]">
                  <Globe className="h-8 w-8 text-primary flex-shrink-0" />
                  <span className="font-bold text-base text-foreground leading-tight truncate">
                    GlobalSpeak language Solutions
                  </span>
                </Link>
                <button
                  type="button"
                  className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-foreground"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <span className="sr-only">Close menu</span>
                  <X className="h-6 w-6" aria-hidden="true" />
                </button>
              </div>
              
              {/* Menu content */}
              <div className="px-4 pb-6">
                <div className="divide-y divide-border">
                  <div className="space-y-2 py-6">
                    {navigation.map((item) =>
                      item.subPages ? (
                        <div key={item.name}>
                          <button
                            onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                            className={cn(
                              "-mx-3 flex w-full items-center justify-between rounded-lg px-3 py-2 text-base font-medium hover:bg-muted",
                              location.pathname === item.href ||
                              item.subPages.some(
                                (page) => location.pathname === page.href || location.pathname.startsWith(page.href)
                              )
                                ? "text-foreground bg-muted"
                                : "text-foreground"
                            )}
                          >
                            {item.name}
                            <ChevronDown
                              className={`h-4 w-4 transition-transform duration-200 ${
                                mobileServicesOpen ? "rotate-180" : ""
                              }`}
                            />
                          </button>
                          {mobileServicesOpen && (
                            <div className="ml-4 mt-2 space-y-1">
                              {item.subPages.map((page) => (
                                <div key={page.title} className="space-y-1">
                                  <Link
                                    to={page.href}
                                    className={cn(
                                      "block rounded-lg px-3 py-2 text-sm font-semibold hover:bg-muted",
                                      location.pathname === page.href || location.pathname.startsWith(page.href)
                                        ? "text-foreground bg-muted"
                                        : "text-foreground"
                                    )}
                                    onClick={() => setMobileMenuOpen(false)}
                                  >
                                    {page.title}
                                  </Link>
                                  <div className="ml-4 space-y-1">
                                    {page.sections?.map((section) => (
                                      <Link
                                        key={section.id}
                                        to={`${page.href}#${section.id}`}
                                        className={cn(
                                          "block rounded-lg px-3 py-1.5 text-sm hover:bg-muted",
                                          location.pathname === page.href && location.hash === `#${section.id}`
                                            ? "text-foreground bg-muted"
                                            : "text-muted-foreground hover:text-foreground"
                                        )}
                                        onClick={() => setMobileMenuOpen(false)}
                                      >
                                        {section.name}
                                      </Link>
                                    ))}
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      ) : (
                        <Link
                          key={item.name}
                          to={item.href}
                          className={cn(
                            "-mx-3 block rounded-lg px-3 py-2 text-base font-medium hover:bg-muted",
                            location.pathname === item.href
                              ? "text-foreground bg-muted"
                              : "text-foreground"
                          )}
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {item.name}
                        </Link>
                      )
                    )}
                  </div>
                  <div className="py-6 space-y-4">
                    {user ? (
                      <>
                        <div className="px-3 py-2 border rounded-lg">
                          <p className="text-sm font-medium">
                            {user.first_name && user.last_name
                              ? `${user.first_name} ${user.last_name}`
                              : user.username}
                          </p>
                          <p className="text-xs text-muted-foreground">{user.email}</p>
                        </div>
                        <Button variant="outline" className="w-full" asChild>
                          <Link to="/dashboard" onClick={() => setMobileMenuOpen(false)}>
                            Dashboard
                          </Link>
                        </Button>
                        <Button
                          variant="outline"
                          className="w-full"
                          onClick={() => {
                            handleLogout()
                            setMobileMenuOpen(false)
                          }}
                        >
                          <LogOut className="mr-2 h-4 w-4" />
                          Sign out
                        </Button>
                      </>
                    ) : (
                      <Button variant="outline" className="w-full" asChild>
                        <Link to="/login" onClick={() => setMobileMenuOpen(false)}>
                          Log in
                        </Link>
                      </Button>
                    )}
                    <ThemeToggle />
                    <Button className="w-full" asChild>
                      <Link to="/contact" onClick={() => setMobileMenuOpen(false)}>
                        Get Quote
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
