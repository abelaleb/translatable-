import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MainLayout } from "@/components/layouts/main-layout";
import {
  Globe,
  FileText,
  CheckCircle,
  Users,
  Clock,
  Award,
  ArrowRight,
  Star,
} from "lucide-react";
import { useEffect, useState, useRef } from "react";
import heroImage from "@/assets/hero-translation.jpg";

const features = [
  {
    name: "Expert Linguists",
    description:
      "Native speakers with industry expertise and professional certifications.",
    icon: Users,
  },
  {
    name: "Fast Turnaround",
    description:
      "Quick delivery without compromising quality. 24/7 availability.",
    icon: Clock,
  },
  {
    name: "Certified Quality",
    description: "ISO-certified processes and rigorous quality assurance.",
    icon: Award,
  },
];

const services = [
  {
    title: "Document Translation",
    description:
      "Legal, medical, technical, and business document translation services.",
    icon: FileText,
    href: "/services/translation-services",
  },
  {
    title: "Website Localization",
    description:
      "Complete website translation and cultural adaptation for global markets.",
    icon: Globe,
    href: "/services/translation-services",
  },
  {
    title: "Certified Translation",
    description: "Official translations for legal and government requirements.",
    icon: CheckCircle,
    href: "/services/legal-certification-services",
  },
];

const stats = [
  { label: "Languages Supported", value: "100+", numericValue: 100 },
  { label: "Projects Completed", value: "10,000+", numericValue: 10000 },
  { label: "Client Satisfaction", value: "99.8%", numericValue: 99.8 },
  { label: "Years of Experience", value: "15+", numericValue: 15 },
];

const partners = [
  {
    name: "Apple",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apple/apple-original.svg",
  },
  {
    name: "Microsoft",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg",
  },
  {
    name: "Google",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg",
  },
  {
    name: "Amazon",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg",
  },
  {
    name: "Slack",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/slack/slack-original.svg",
  },
  {
    name: "Twitter",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/twitter/twitter-original.svg",
  },
];

function AnimatedCounter({
  value,
  suffix,
  duration = 2000,
}: {
  value: number;
  suffix: string;
  duration?: number;
}) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let startTime: number;
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      setCount(progress * value);
      if (progress < 1) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }, [isVisible, value, duration]);

  const displayValue =
    value >= 100 ? Math.floor(count).toLocaleString() : count.toFixed(1);

  return (
    <span ref={ref} className="tabular-nums">
      {displayValue}
      {suffix}
    </span>
  );
}

export default function Home() {
  return (
    <MainLayout>
      {/* Hero Section - Lokalise-inspired */}
      <section className="relative overflow-hidden bg-background">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:py-24 lg:px-8 lg:py-32">
          <div className="text-center max-w-4xl mx-auto">
            {/* Badge */}
            <div className="flex justify-center mb-8 animate-fade-in-up">
              <Badge
                variant="outline"
                className="px-4 py-1.5 text-sm font-medium border-border bg-background/50 backdrop-blur-sm"
              >
                <Star className="h-4 w-4 mr-2 text-accent fill-accent" />
                Customers rated us #1
              </Badge>
            </div>

            {/* Headline */}
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl animate-fade-in-up [animation-delay:100ms]">
              Reach global, <span className="text-accent">speak local</span>
            </h1>
            {/* Subheadline */}
            <p className="mt-6 text-lg leading-8 text-muted-foreground max-w-2xl mx-auto animate-fade-in-up [animation-delay:200ms]">
              Automate and collaborate on all your translation and localization
              projects. Accelerate international growth and create more
              meaningful customer experiences.
            </p>

            {/* Trust line */}
            <p className="mt-8 text-sm text-muted-foreground animate-fade-in-up [animation-delay:300ms]">
              TransGlobal is{" "}
              <span className="text-accent font-medium">loved</span> by tech
              teams at 3000+ global companies
            </p>

            {/* Partner logos marquee */}
            <div className="mt-8 overflow-hidden animate-fade-in-up [animation-delay:400ms]">
              <div className="flex items-center justify-center gap-x-8 md:gap-x-12 flex-wrap">
                {partners.map((partner) => (
                  <img
                    key={partner.name}
                    className="h-6 md:h-8 w-auto object-contain opacity-60 hover:opacity-100 transition-opacity grayscale hover:grayscale-0"
                    src={partner.logo}
                    alt={partner.name}
                  />
                ))}
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up [animation-delay:500ms]">
              <Button size="lg" className="rounded-full px-6" asChild>
                <Link to="/contact">
                  Get Free Quote
                  <ArrowRight className="ml-2 h-3 w-3" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="rounded-full px-6 dark:text-foreground text-foreground"
                asChild
              >
                <Link to="/services">View Services</Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Hero Image */}
        <div className="mx-auto max-w-6xl px-6 pb-16 lg:px-8 animate-fade-in-up [animation-delay:700ms]">
          <div className="overflow-hidden rounded-2xl shadow-2xl ring-1 ring-border">
            <img
              src={heroImage}
              alt="Professional translation team collaborating"
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 sm:py-24 bg-muted">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:max-w-none">
            <div className="text-center">
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Trusted by businesses worldwide
              </h2>
              <p className="mt-4 text-lg leading-8 text-muted-foreground">
                Our numbers speak for themselves
              </p>
            </div>
            <dl className="mt-16 grid grid-cols-1 gap-1 overflow-hidden rounded-2xl text-center sm:grid-cols-2 lg:grid-cols-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex flex-col bg-card p-8 transition-colors"
                >
                  <dt className="text-sm font-medium leading-6 text-muted-foreground">
                    {stat.label}
                  </dt>
                  <dd className="order-first text-4xl font-bold tracking-tight text-primary">
                    <AnimatedCounter
                      value={stat.numericValue}
                      suffix={stat.value.includes("%") ? "%" : "+"}
                    />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 sm:py-24 bg-background">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:text-center">
            <Badge variant="outline" className="mb-4">
              Why Choose Us
            </Badge>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Excellence in every translation
            </h2>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              We combine human expertise with cutting-edge technology to deliver
              translations that resonate with your target audience.
            </p>
          </div>
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
            <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-10 lg:max-w-none lg:grid-cols-3">
              {features.map((feature) => (
                <div key={feature.name} className="relative group">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary mb-5 group-hover:scale-110 transition-transform">
                    <feature.icon
                      className="h-6 w-6 text-primary-foreground"
                      aria-hidden="true"
                    />
                  </div>
                  <dt className="text-lg font-semibold leading-7 text-foreground">
                    {feature.name}
                  </dt>
                  <dd className="mt-2 text-base leading-7 text-muted-foreground">
                    {feature.description}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 sm:py-24 bg-background">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Our Services
            </h2>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              Comprehensive translation solutions for every business need
            </p>
          </div>
          <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-6 lg:mx-0 lg:max-w-none lg:grid-cols-3">
            {services.map((service) => (
              <Card
                key={service.title}
                className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-border"
              >
                <CardHeader>
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 mb-4 group-hover:bg-primary transition-colors">
                    <service.icon className="h-6 w-6 text-primary group-hover:text-primary-foreground transition-colors" />
                  </div>
                  <CardTitle className="text-foreground">
                    {service.title}
                  </CardTitle>
                  <CardDescription>{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button
                    variant="ghost"
                    className="group/btn p-0 h-auto font-medium text-primary hover:text-primary/80"
                    asChild
                  >
                    <Link to={service.href}>
                      Learn More
                      <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial Section - Dark card like Lokalise */}
      <section className="py-16 sm:py-24 bg-muted">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Card className="bg-card-dark text-card-dark-foreground border-0 overflow-hidden">
            <CardContent className="p-8 md:p-12 lg:p-16">
              <div className="flex flex-col md:flex-row items-start gap-8">
                <div className="flex-shrink-0">
                  <div className="h-20 w-20 rounded-full bg-muted overflow-hidden">
                    <img
                      src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face"
                      alt="Sarah Johnson"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
                <div className="flex-1">
                  <blockquote className="text-xl md:text-2xl font-medium leading-relaxed">
                    "TransGlobal provides an excellent platform for managing
                    multiple localization projects in one place. Its continuous
                    localization capabilities are intuitive and make it easy to
                    keep content up to date."
                  </blockquote>
                  <div className="mt-6">
                    <p className="font-semibold">Sarah Johnson</p>
                    <p className="text-muted-foreground text-sm">
                      Head of Localization, TechCorp Inc.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-24 bg-primary">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl">
              Ready to go global?
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-primary-foreground/80">
              Get started with a free quote today and discover how professional
              translation can expand your business reach.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                size="lg"
                variant="secondary"
                className="rounded-full px-8"
                asChild
              >
                <Link to="/contact">
                  Get Free Quote
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="rounded-full px-8 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 bg-transparent"
                asChild
              >
                <Link to="/about">Learn More</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
