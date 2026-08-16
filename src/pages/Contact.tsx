import { useState } from "react"
import { MainLayout } from "@/components/layouts/main-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Send,
  FileText,
  Globe,
  Mic,
  Video
} from "lucide-react"

const contactInfo = [
  {
    icon: Mail,
    title: "Email Us",
    details: "info@transglobal.com",
    subtext: "We'll respond within 2 hours"
  },
  {
    icon: Phone,
    title: "Call Us",
    details: "+1 (555) 123-4567",
    subtext: "Mon-Fri 9am-6pm EST"
  },
  {
    icon: MapPin,
    title: "Visit Us",
    details: "123 Translation Ave, NY 10001",
    subtext: "By appointment only"
  },
  {
    icon: Clock,
    title: "Business Hours",
    details: "24/7 Support Available",
    subtext: "For urgent projects"
  }
]

const serviceTypes = [
  { value: "document", label: "Document Translation", icon: FileText },
  { value: "website", label: "Website Localization", icon: Globe },
  { value: "interpretation", label: "Interpretation Services", icon: Mic },
  { value: "audiovisual", label: "Audio/Video Services", icon: Video },
  { value: "other", label: "Other Services", icon: FileText }
]

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { toast } = useToast()

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false)
      toast({
        title: "Quote request received!",
        description: "We'll get back to you within 2 hours with a detailed quote.",
      })
      // Reset form
      ;(e.target as HTMLFormElement).reset()
    }, 1500)
  }

  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="py-16 sm:py-24 bg-hero bg-secondary dark:bg-background/90">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Request a Free Quote
            </h1>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              Tell us about your project and we'll provide a detailed quote within 2 hours. No obligation, no hidden fees.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-12 -mt-8 bg-secondary dark:bg-background">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {contactInfo.map((info) => (
              <Card key={info.title} className="text-center border-border/50 hover:shadow-md transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 mx-auto mb-4">
                    <info.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground">{info.title}</h3>
                  <p className="text-primary font-medium mt-1">{info.details}</p>
                  <p className="text-sm text-muted-foreground mt-1">{info.subtext}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Quote Form Section */}
      <section className="py-16 sm:py-24 bg-secondary dark:bg-background/90 ">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Form */}
            <Card className="border-border/50 shadow-lg">
              <CardHeader>
                <CardTitle>Project Details</CardTitle>
                <CardDescription>
                  Fill out the form below and we'll get back to you with a quote.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">First Name *</Label>
                      <Input id="firstName" placeholder="John" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last Name *</Label>
                      <Input id="lastName" placeholder="Doe" required />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <Input id="email" type="email" placeholder="john@company.com" required />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" type="tel" placeholder="+1 (555) 123-4567" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="company">Company Name</Label>
                    <Input id="company" placeholder="Your Company" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="service">Service Type *</Label>
                    <Select required>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a service" />
                      </SelectTrigger>
                      <SelectContent>
                        {serviceTypes.map((service) => (
                          <SelectItem key={service.value} value={service.value}>
                            {service.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="sourceLanguage">Source Language *</Label>
                      <Input id="sourceLanguage" placeholder="e.g., English" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="targetLanguage">Target Language(s) *</Label>
                      <Input id="targetLanguage" placeholder="e.g., Spanish, French" required />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="wordCount">Estimated Word Count</Label>
                    <Input id="wordCount" type="number" placeholder="e.g., 5000" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="deadline">Desired Deadline</Label>
                    <Input id="deadline" type="date" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Project Description *</Label>
                    <Textarea 
                      id="message" 
                      placeholder="Tell us about your project, specific requirements, or any questions you have..."
                      rows={4}
                      required
                    />
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary-foreground" />
                    ) : (
                      <>
                        <Send className="mr-2 h-4 w-4" />
                        Submit Quote Request
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Info Panel */}
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">Why Choose TransGlobal?</h2>
                <ul className="space-y-4">
                  {[
                    "Free quotes within 2 hours",
                    "No hidden fees or surprises",
                    "100+ languages supported",
                    "Certified & experienced translators",
                    "Secure file handling",
                    "24/7 support for urgent projects"
                  ].map((item) => (
                    <li key={item} className="flex items-start">
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 mr-3 flex-shrink-0">
                        <div className="h-2 w-2 rounded-full bg-primary" />
                      </div>
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Card className="bg-primary text-primary-foreground border-0">
                <CardContent className="pt-6">
                  <h3 className="text-xl font-semibold mb-2">Need Urgent Translation?</h3>
                  <p className="text-primary-foreground/90 mb-4">
                    For time-sensitive projects, call us directly for immediate assistance.
                  </p>
                  <Button variant="secondary" className="w-full" asChild>
                    <a href="tel:+15551234567">
                      <Phone className="mr-2 h-4 w-4" />
                      Call +1 (555) 123-4567
                    </a>
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-border/50">
                <CardContent className="pt-6">
                  <h3 className="text-lg font-semibold text-foreground mb-2">Response Time</h3>
                  <p className="text-muted-foreground text-sm">
                    We typically respond to quote requests within 2 hours during business hours. 
                    For urgent requests, please call us directly.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  )
}
