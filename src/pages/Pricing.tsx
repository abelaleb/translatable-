import { MainLayout } from "@/components/layouts/main-layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Star } from "lucide-react";
import heroImage from "@/assets/hero-pricing.jpg";

const pricingTiers = [
  {
    name: "Document Translation",
    description: "Professional document translation services",
    unit: "per word",
    price: "$0.15",
    features: [
      "Certified translators",
      "Quality assurance",
      "48-hour delivery",
      "Free revision",
      "Multiple file formats"
    ],
    popular: false
  },
  {
    name: "Audio Transcription",
    description: "Accurate audio and video transcription",
    unit: "per minute",
    price: "$2.50",
    features: [
      "99% accuracy guarantee",
      "Timestamping included",
      "Multiple speaker identification",
      "24-hour turnaround",
      "Confidentiality assured"
    ],
    popular: false
  },
  {
    name: "Live Interpretation",
    description: "Real-time interpretation services",
    unit: "per hour",
    price: "$85.00",
    features: [
      "Professional interpreters",
      "Video/phone support",
      "Same-day availability",
      "Industry expertise",
      "Multi-language support"
    ],
    popular: false
  },
  {
    name: "Legal Certification",
    description: "Certified and notarized translations",
    unit: "per document",
    price: "$45.00",
    features: [
      "Court-ready certification",
      "Notarization included",
      "Apostille service",
      "Legal compliance",
      "Express delivery option"
    ],
    popular: false
  }
];

export default function Pricing() {
  return (
    <MainLayout>
      <div className="min-h-screen bg-gradient-subtle bg-secondary dark:bg-background/90">
        {/* Hero Section */}
        <section className="relative py-20 px-6 text-center overflow-hidden">
          <div className="absolute inset-0">
            <img 
              src={heroImage} 
              alt="Transparent pricing for professional translation services"
              className="w-full h-full object-cover"
            />
           <div className="absolute inset-0 bg-gradient-to-br from-primary/90 to-primary/70"></div>
           </div>
          <div className="relative max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-heading font-bold text-white mb-6">
              Transparent Pricing for
              <span className="text-blue-200"> Professional Services</span>
            </h1>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Choose the perfect plan for your language service needs. No hidden fees, just clear, competitive pricing.
            </p>
          </div>
        </section>

        {/* Pricing Cards */}
        <section className="py-16 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {pricingTiers.map((tier, index) => (
                <Card key={tier.name} className={`relative ${tier.popular ? 'border-primary shadow-lg scale-105' : ''}`}>
                  {tier.popular && (
                    <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground">
                      <Star className="w-3 h-3 mr-1" />
                      Most Popular
                    </Badge>
                  )}
                  <CardHeader className="text-center pb-4">
                    <CardTitle className="text-2xl font-heading">{tier.name}</CardTitle>
                    <CardDescription className="text-muted-foreground">
                      {tier.description}
                    </CardDescription>
                    <div className="mt-4">
                      <span className="text-4xl font-bold text-foreground">{tier.price}</span>
                      <span className="text-muted-foreground ml-2">{tier.unit}</span>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <ul className="space-y-3">
                      {tier.features.map((feature) => (
                        <li key={feature} className="flex items-center text-sm">
                          <Check className="w-4 h-4 text-primary mr-3 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Button className="w-full mt-6" variant={tier.popular ? "default" : "outline"}>
                      Get Started
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Additional Information */}
        <section className="py-16 px-6 bg-muted dark:bg-background/90">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-heading font-bold mb-6">Need a Custom Quote?</h2>
            <p className="text-muted-foreground mb-8">
              For large projects, ongoing partnerships, or specialized requirements, we offer customized pricing solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg">Contact Sales</Button>
              <Button size="lg" variant="outline">View Sample Work</Button>
            </div>
          </div>
        </section>
      </div>
    </MainLayout>
  );
}