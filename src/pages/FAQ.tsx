import { MainLayout } from "@/components/layouts/main-layout"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Link } from "react-router-dom"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { MessageSquare, Clock, Award, ArrowRight } from "lucide-react"
import heroImage from "@/assets/hero-faq.jpg"

const faqCategories = [
  {
    title: "General Questions",
    faqs: [
      {
        question: "What languages do you support?",
        answer: "We support over 100 languages including all major European, Asian, Middle Eastern, and African languages. Our network includes native-speaking translators for languages ranging from Spanish and French to Mandarin, Arabic, Hindi, and many others. If you need a specific language combination, please contact us to confirm availability."
      },
      {
        question: "How much do translation services cost?",
        answer: "Translation costs vary depending on language pair, subject matter, urgency, and volume. Our rates typically start at $0.15 per word for common language pairs and standard content. Technical, legal, or medical content may have higher rates due to specialization requirements. We provide detailed quotes within 2 hours of receiving your project details."
      },
      {
        question: "How long does a translation project take?",
        answer: "Turnaround time depends on project size and complexity. A standard 1,000-word document typically takes 1-2 business days. Larger projects are calculated at approximately 2,000-2,500 words per day per translator. Rush jobs can often be accommodated with expedited services for urgent deadlines."
      },
      {
        question: "Do you offer certified translations?",
        answer: "Yes, we provide certified translations for official documents such as birth certificates, diplomas, marriage certificates, and legal documents. Our certified translations are accepted by government agencies, courts, universities, and other official institutions. Each certified translation includes a certificate of accuracy and translator credentials."
      }
    ]
  },
  {
    title: "Quality & Process",
    faqs: [
      {
        question: "How do you ensure translation quality?",
        answer: "We follow a rigorous quality assurance process that includes: (1) Assignment to subject matter experts and native speakers, (2) Translation by certified linguists, (3) Review and editing by a second linguist, (4) Proofreading for grammar and consistency, (5) Final quality check using advanced CAT tools. All our translators are certified and have extensive experience in their specialization areas."
      },
      {
        question: "What is your revision policy?",
        answer: "We offer unlimited revisions within 30 days of delivery at no additional cost if the changes fall within the original project scope. If you need modifications that expand beyond the original requirements, we'll provide a quote for the additional work. We're committed to your complete satisfaction with the final translation."
      },
      {
        question: "Do you use machine translation or AI?",
        answer: "While we leverage advanced CAT (Computer-Assisted Translation) tools and AI for consistency and efficiency, all our translations are performed by human linguists. We may use machine translation as a starting point for large volume projects, but every sentence is reviewed, edited, and refined by our expert translators to ensure accuracy and natural flow."
      },
      {
        question: "What file formats do you accept?",
        answer: "We accept virtually all file formats including MS Word, Excel, PowerPoint, PDF, HTML, XML, InDesign, Illustrator, Photoshop, and many others. For complex layouts or specialized formats, we maintain the original formatting and design. If you have a unique format, please contact us to confirm compatibility."
      }
    ]
  },
  {
    title: "Specialized Services",
    faqs: [
      {
        question: "Do you handle technical translations?",
        answer: "Yes, we specialize in technical translations across multiple industries including engineering, IT, manufacturing, and healthcare. Our technical translators have relevant industry experience and understand complex terminology. We maintain glossaries and style guides to ensure consistency across all technical documentation."
      },
      {
        question: "Can you localize my website or software?",
        answer: "Absolutely! We provide comprehensive localization services including website translation, software interface localization, mobile app localization, and e-commerce platform adaptation. Our localization goes beyond translation to include cultural adaptation, local market research, and technical implementation support."
      },
      {
        question: "Do you offer audio and video translation services?",
        answer: "Yes, we provide transcription, translation, and subtitling services for audio and video content. This includes podcast translation, interview transcription, video subtitling, voice-over script translation, and dubbing preparation. We can work with various media formats and provide time-coded subtitles when needed."
      },
      {
        question: "What about legal document translation?",
        answer: "We have certified legal translators who specialize in various areas of law including contracts, court documents, patents, compliance materials, and immigration papers. Our legal translators understand the importance of precision in legal terminology and maintain strict confidentiality standards."
      }
    ]
  },
  {
    title: "Business & Pricing",
    faqs: [
      {
        question: "Do you offer volume discounts?",
        answer: "Yes, we provide volume discounts for large projects (typically over 10,000 words) and for clients with ongoing translation needs. We also offer preferential rates for long-term partnerships and annual contracts. Contact us to discuss volume pricing for your specific requirements."
      },
      {
        question: "What payment methods do you accept?",
        answer: "We accept various payment methods including credit cards, PayPal, bank transfers, and checks. For ongoing clients, we offer NET 30 payment terms. Payment is typically due 50% upfront for new clients, with the balance due upon delivery. We provide detailed invoices and can accommodate specific billing requirements."
      },
      {
        question: "Can you work with urgent deadlines?",
        answer: "Yes, we offer expedited services for urgent projects. Rush jobs typically incur a 25-50% surcharge depending on the timeline. We have translators available 24/7 across different time zones to accommodate tight deadlines. For the fastest service, contact us directly by phone to discuss your urgent requirements."
      },
      {
        question: "Do you sign NDAs and confidentiality agreements?",
        answer: "Absolutely. We take confidentiality very seriously and are happy to sign NDAs, confidentiality agreements, and other legal documents to protect your sensitive information. All our translators and staff are bound by strict confidentiality agreements, and we use secure systems for file transfer and storage."
      }
    ]
  }
]

const quickHelp = [
  {
    title: "Still have questions?",
    description: "Our support team is here to help",
    icon: MessageSquare,
    action: "Contact Us",
    link: "/contact"
  },
  {
    title: "Need urgent assistance?", 
    description: "Call us for immediate support",
    icon: Clock,
    action: "Call Now",
    link: "tel:+15551234567"
  },
  {
    title: "Want to learn more?",
    description: "Explore our detailed service pages",
    icon: Award,
    action: "View Services",
    link: "/services"
  }
]

export default function FAQ() {
  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="relative py-24 sm:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={heroImage} 
            alt="FAQ and customer support for translation services"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/90 to-primary/70"></div>
        </div>
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center animate-fade-in-up">
            <Badge variant="outline" className="mb-4 bg-background/20 text-primary-foreground border-primary-foreground/30">
              FAQ
            </Badge>
            <h1 className="text-4xl font-bold tracking-tight text-primary-foreground sm:text-5xl">
              Frequently Asked Questions
            </h1>
            <p className="mt-6 text-lg leading-8 text-primary-foreground/90">
              Find answers to common questions about our translation services, pricing, and process.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-24 bg-secondary dark:bg-background">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <div className="space-y-12">
              {faqCategories.map((category, categoryIndex) => (
                <div key={category.title} className={`animate-fade-in-up delay-${Math.min((categoryIndex + 1) * 200, 800)}`}>
                  <h2 className="text-2xl font-bold text-foreground mb-6">{category.title}</h2>
                  <Accordion type="single" collapsible className="space-y-4">
                    {category.faqs.map((faq, index) => (
                      <AccordionItem 
                        key={index} 
                        value={`${category.title}-${index}`} 
                        className="border border-border rounded-lg px-6 data-[state=open]:bg-muted/30"
                      >
                        <AccordionTrigger className="text-left font-medium hover:no-underline py-4 text-foreground">
                          {faq.question}
                        </AccordionTrigger>
                        <AccordionContent className="text-muted-foreground pt-0 pb-4">
                          {faq.answer}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Quick Help Section */}
      <section className="py-24 bg-hero-warm bg-secondary dark:bg-background/90">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-12 animate-fade-in-up">
            <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">
              Need More Help?
            </h2>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              Can't find what you're looking for? We're here to help you get the answers you need.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
            {quickHelp.map((help, index) => (
              <Card key={help.title} className={`text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1 animate-fade-in-up delay-${(index + 1) * 200}`}>
                <CardHeader>
                  <div className="mx-auto p-3 bg-primary rounded-lg w-fit mb-4">
                    <help.icon className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <CardTitle className="text-lg">{help.title}</CardTitle>
                  <CardDescription>{help.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button asChild className="w-full group">
                    <Link to={help.link}>
                      {help.action}
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-muted dark:bg-background/90">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center animate-fade-in-up">
            <h2 className="text-2xl font-bold tracking-tight text-foreground mb-6">
              Didn't find your answer?
            </h2>
            <p className="text-muted-foreground mb-8">
              Contact our team directly and we'll provide personalized assistance for your specific needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild className="group">
                <Link to="/contact">
                  Contact Support
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="dark:text-foreground text-foreground/65" asChild>
                <Link to="/contact">Request Quote</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  )
}
