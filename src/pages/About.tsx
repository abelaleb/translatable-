import { MainLayout } from "@/components/layouts/main-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Link } from "react-router-dom"
import { Users, Award, Heart, Lightbulb, Target, ArrowRight } from "lucide-react"
import heroImage from "@/assets/hero-contact.jpg"

const values = [
  {
    title: "Quality First",
    description: "We never compromise on quality. Every translation undergoes rigorous review processes.",
    icon: Award,
  },
  {
    title: "Cultural Sensitivity",
    description: "We understand that translation is about more than words—it's about cultural context.",
    icon: Heart,
  },
  {
    title: "Innovation",
    description: "We combine human expertise with cutting-edge technology for optimal results.",
    icon: Lightbulb,
  },
  {
    title: "Client Focus",
    description: "Your success is our success. We tailor our services to meet your specific needs.",
    icon: Target,
  },
]

const team = [
  {
    name: "Sarah Johnson",
    title: "CEO & Founder",
    bio: "15+ years in translation industry. Former head of localization at Fortune 500 companies.",
    languages: "English, Spanish, French"
  },
  {
    name: "Dr. Michael Chen", 
    title: "Head of Quality Assurance",
    bio: "PhD in Linguistics. 20+ years experience in translation quality management.",
    languages: "English, Mandarin, Japanese"
  },
  {
    name: "Maria Rodriguez",
    title: "Director of Operations", 
    bio: "MBA in International Business. Expert in scaling translation operations globally.",
    languages: "English, Spanish, Portuguese"
  },
  {
    name: "Ahmed Hassan",
    title: "Technology Director",
    bio: "Former software engineer. Specialist in translation technology and CAT tools.",
    languages: "English, Arabic, German"
  }
]

const milestones = [
  { year: "2009", event: "TransGlobal founded with a vision to break down language barriers" },
  { year: "2012", event: "Reached 1,000 completed projects milestone" },
  { year: "2015", event: "Expanded to serve 50+ languages with certified translators" },
  { year: "2018", event: "Achieved ISO 17100 certification for translation services" },
  { year: "2020", event: "Launched advanced CAT tools and AI-assisted quality assurance" },
  { year: "2022", event: "Opened offices in Europe and Asia to serve global clients 24/7" },
  { year: "2024", event: "Serving 100+ languages with 10,000+ completed projects" }
]

export default function About() {
  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="relative py-24 sm:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={heroImage} 
            alt="International team collaborating in modern office"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/90 to-primary/70"></div>
        </div>
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center animate-fade-in-up">
            <h1 className="text-4xl font-bold tracking-tight text-primary-foreground sm:text-6xl">
              Connecting the World Through Language
            </h1>
            <p className="mt-6 text-lg leading-8 text-primary-foreground/90">
              For over 15 years, we've been helping businesses break down language barriers and connect with global audiences through professional translation services.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 sm:py-32 bg-secondary dark:bg-background/90">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 lg:mx-0 lg:max-w-none lg:grid-cols-2 lg:items-start lg:gap-y-10">
            <div className="lg:col-span-2 lg:col-start-1 lg:row-start-1 lg:mx-auto lg:grid lg:w-full lg:max-w-7xl lg:grid-cols-2 lg:gap-x-8 lg:px-8">
              <div className="lg:pr-4">
                <div className="lg:max-w-lg animate-fade-in-up">
                  <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Our Story</h2>
                  <p className="mt-6 text-xl leading-8 text-muted-foreground">
                    Founded in 2009 by a team of linguists and technology experts, TransGlobal began with a simple mission: to help businesses communicate effectively across language barriers.
                  </p>
                </div>
              </div>
            </div>
            <div className="lg:col-span-2 lg:col-start-1 lg:row-start-2 lg:mx-auto lg:grid lg:w-full lg:max-w-7xl lg:grid-cols-2 lg:gap-x-8 lg:px-8">
              <div className="lg:pr-4">
                <div className="max-w-xl text-base leading-7 text-muted-foreground lg:max-w-lg animate-fade-in-up delay-200">
                  <p>
                    What started as a small team of passionate translators has grown into a global network of over 500 certified linguists, serving clients in more than 100 languages. We've maintained our commitment to quality while embracing technology to enhance our services.
                  </p>
                  <p className="mt-8">
                    Today, we're proud to be a trusted partner for businesses ranging from startups to Fortune 500 companies, helping them expand into new markets and connect with customers worldwide.
                  </p>
                  <div className="mt-8">
                    <Button asChild className="group">
                      <Link to="/contact">
                        Work With Us
                        <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
              <div className="pt-8 lg:pt-0 animate-fade-in-up delay-400">
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: "Languages", value: "100+" },
                    { label: "Translators", value: "500+" },
                    { label: "Projects", value: "10,000+" },
                    { label: "Countries", value: "50+" }
                  ].map((stat) => (
                    <div key={stat.label} className="bg-card p-6 rounded-lg border hover:shadow-lg transition-shadow">
                      <div className="text-2xl font-bold text-primary">{stat.value}</div>
                      <div className="text-sm text-muted-foreground">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 sm:py-32 bg-hero-warm bg-secondary dark:bg-background/90">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16 animate-fade-in-up">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Our Values</h2>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              The principles that guide everything we do
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <Card key={value.title} className={`text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1 animate-fade-in-up delay-${(index + 1) * 200}`}>
                <CardHeader>
                  <div className="mx-auto p-3 bg-primary rounded-lg w-fit mb-4">
                    <value.icon className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <CardTitle className="text-lg">{value.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{value.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 sm:py-32 bg-secondary dark:bg-background/90">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16 animate-fade-in-up">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Meet Our Leadership</h2>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              Industry experts leading our mission to connect the world through language
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member, index) => (
              <Card key={member.name} className={`text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1 animate-fade-in-up delay-${(index + 1) * 200}`}>
                <CardHeader>
                  <div className="mx-auto h-20 w-20 bg-primary rounded-full flex items-center justify-center mb-4">
                    <Users className="h-10 w-10 text-primary-foreground" />
                  </div>
                  <CardTitle className="text-lg">{member.name}</CardTitle>
                  <Badge variant="secondary">{member.title}</Badge>
                </CardHeader>
                <CardContent className="space-y-3">
                  <CardDescription>{member.bio}</CardDescription>
                  <div className="text-sm text-muted-foreground">
                    <strong>Languages:</strong> {member.languages}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-24 sm:py-32 bg-muted dark:bg-background/90">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16 animate-fade-in-up">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Our Journey</h2>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              Key milestones in our growth and evolution
            </p>
          </div>
          <div className="space-y-8 max-w-3xl mx-auto">
            {milestones.map((milestone, index) => (
              <div key={milestone.year} className={`flex items-start space-x-4 animate-fade-in-up delay-${Math.min((index + 1) * 100, 800)}`}>
                <div className="flex-shrink-0">
                  <div className="h-12 w-12 bg-primary rounded-full flex items-center justify-center">
                    <span className="text-sm font-bold text-primary-foreground">{milestone.year}</span>
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <Card className="hover:shadow-lg transition-all duration-300">
                    <CardContent className="p-6">
                      <p className="text-foreground">{milestone.event}</p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative isolate overflow-hidden bg-primary">
        <div className="px-6 py-24 sm:px-6 sm:py-32 lg:px-8">
          <div className="mx-auto max-w-2xl text-center animate-fade-in-up">
            <h2 className="text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl">
              Ready to work together?
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-primary-foreground/90">
              Join thousands of satisfied clients who trust TransGlobal for their translation needs. Let's discuss your project today.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Button size="lg" variant="secondary" asChild className="group">
                <Link to="/contact">
                  Start Your Project
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="text-primary-foreground border-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent" asChild>
                <Link to="/services">Our Services</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  )
}
