"use client";

import { MainLayout } from "@/components/layouts/main-layout";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { CheckCircle } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

const audioVisualServices = [
  {
    id: "subtitling",
    title: "Subtitling",
    description:
      "Professional subtitling services for videos, films, and multimedia content in multiple languages.",
    features: [
      "Multilingual subtitles",
      "Time-coded accuracy",
      "Cultural adaptation",
      "Multiple formats",
    ],
  },
  {
    id: "voice-over",
    title: "Voice-over",
    description:
      "Native voice-over services with professional voice talents for commercials, documentaries, and e-learning.",
    features: [
      "Native speakers",
      "Professional recording",
      "Multiple accents",
      "Quick turnaround",
    ],
  },
  {
    id: "dubbing",
    title: "Dubbing",
    description:
      "Complete dubbing solutions with lip-sync accuracy for films, TV shows, and corporate videos.",
    features: [
      "Lip-sync accuracy",
      "Professional actors",
      "Studio quality",
      "Cultural localization",
    ],
  },
];

const interpretationServices = [
  {
    id: "remote-video",
    title: "Remote Video Interpretation",
    description:
      "Professional video interpretation services enabling face-to-face communication across languages and locations.",
    features: [
      "High-quality video calls",
      "Multi-platform support",
      "24/7 availability",
      "Secure connections",
    ],
  },
  {
    id: "phone",
    title: "Phone Interpretation",
    description:
      "Instant telephone interpretation services for immediate communication needs across multiple languages.",
    features: [
      "Immediate access",
      "200+ languages",
      "24/7 service",
      "Pay-per-minute options",
    ],
  },
  {
    id: "conference",
    title: "Conference Interpretation",
    description:
      "Professional simultaneous and consecutive interpretation for conferences, meetings, and corporate events.",
    features: [
      "Simultaneous interpretation",
      "Professional equipment",
      "Multi-language support",
      "Technical expertise",
    ],
  },
  {
    id: "consecutive",
    title: "Consecutive Interpretation",
    description:
      "Sequential interpretation services where the interpreter speaks after the original speaker has finished.",
    features: [
      "Note-taking expertise",
      "Memory techniques",
      "Cultural mediation",
      "Professional discretion",
    ],
  },
  {
    id: "court",
    title: "Court Interpreting",
    description:
      "Certified legal interpreters for court proceedings, depositions, and legal consultations.",
    features: [
      "Certified interpreters",
      "Legal terminology",
      "Oath administration",
      "Confidentiality guaranteed",
    ],
  },
  {
    id: "police",
    title: "Police Interpreting",
    description:
      "Specialized interpretation services for law enforcement interactions and investigations.",
    features: [
      "Security clearance",
      "Emergency response",
      "24/7 availability",
      "Sensitive situations",
    ],
  },
  {
    id: "nhs",
    title: "NHS Interpreting Service",
    description:
      "Healthcare interpretation services for medical appointments and consultations within the NHS system.",
    features: [
      "Medical terminology",
      "Patient confidentiality",
      "Cultural sensitivity",
      "Emergency coverage",
    ],
  },
];

const legalCertificationServices = [
  {
    id: "notarised",
    title: "Notarised Translation",
    description:
      "Official notarised translations for legal documents requiring notarial certification and authentication.",
    features: [
      "Official notarization",
      "Legal validity",
      "Government acceptance",
      "Certified translators",
    ],
  },
  {
    id: "certified",
    title: "Certified Translation",
    description:
      "Certified translation services for official documents with translator's certification and signature.",
    features: [
      "Translator certification",
      "Official stamp",
      "Legal compliance",
      "Multiple languages",
    ],
  },
  {
    id: "apostille",
    title: "Apostille Translation",
    description:
      "Apostille translation services for international document authentication and recognition.",
    features: [
      "International validity",
      "Hague Convention compliance",
      "Government processing",
      "Global acceptance",
    ],
  },
  {
    id: "patent",
    title: "Patent Filing",
    description:
      "Specialized patent translation and filing services for intellectual property protection globally.",
    features: [
      "Technical expertise",
      "Patent office compliance",
      "Multiple jurisdictions",
      "IP protection",
    ],
  },
];

const transcriptionServices = [
  {
    id: "financial",
    title: "Financial Transcription",
    description:
      "Accurate transcription services for financial meetings, earnings calls, and investment reports.",
    features: [
      "Financial terminology",
      "Confidential handling",
      "Quick turnaround",
      "Multiple formats",
    ],
  },
  {
    id: "insurance",
    title: "Insurance Transcription",
    description:
      "Specialized transcription for insurance claims, interviews, and policy documentation.",
    features: [
      "Insurance expertise",
      "Legal compliance",
      "Secure processing",
      "Detailed accuracy",
    ],
  },
  {
    id: "legal",
    title: "Legal Transcription",
    description:
      "Professional legal transcription for court proceedings, depositions, and legal consultations.",
    features: [
      "Legal terminology",
      "Verbatim accuracy",
      "Time-stamped",
      "Confidential service",
    ],
  },
  {
    id: "media",
    title: "Media Transcription",
    description:
      "Comprehensive transcription services for interviews, podcasts, and broadcast content.",
    features: [
      "Multi-speaker identification",
      "Broadcast quality",
      "Fast delivery",
      "Format flexibility",
    ],
  },
  {
    id: "medical",
    title: "Medical Transcription",
    description:
      "Precise medical transcription services for healthcare providers and research institutions.",
    features: [
      "Medical terminology",
      "HIPAA compliant",
      "Quality assurance",
      "Clinical expertise",
    ],
  },
  {
    id: "public-sector",
    title: "Public Sector Transcription",
    description:
      "Government and public sector transcription services for meetings, hearings, and official proceedings.",
    features: [
      "Government compliance",
      "Public accessibility",
      "Official formatting",
      "Secure handling",
    ],
  },
];

const translationServices = [
  {
    id: "app-translation",
    title: "App Translation",
    description:
      "Localize your mobile and web applications for global markets with culturally adapted content that resonates with local users.",
    features: [
      "Native app localization",
      "UI/UX text adaptation",
      "App store optimization",
      "Cultural adaptation",
    ],
  },
  {
    id: "back-translation",
    title: "Back Translation",
    description:
      "Ensure accuracy and quality through our back translation process, where translated content is translated back to the original language.",
    features: [
      "Quality assurance",
      "Accuracy verification",
      "Medical document validation",
      "Legal document verification",
    ],
  },
  {
    id: "desktop-publishing",
    title: "Desktop Publishing",
    description:
      "Professional layout and formatting services for multilingual documents, maintaining design integrity across languages.",
    features: [
      "Multilingual typesetting",
      "Layout adaptation",
      "Font optimization",
      "Print-ready formats",
    ],
  },
  {
    id: "machine-translation",
    title: "Machine Translation",
    description:
      "AI-powered translation solutions combined with human post-editing for fast, cost-effective multilingual content.",
    features: [
      "AI-powered translation",
      "Human post-editing",
      "Custom MT engines",
      "API integration",
    ],
  },
  {
    id: "proofreading",
    title: "Proofreading",
    description:
      "Meticulous proofreading and editing services to ensure your translated content is error-free and professionally polished.",
    features: [
      "Grammar correction",
      "Style consistency",
      "Cultural appropriateness",
      "Final quality check",
    ],
  },
  {
    id: "website-translation",
    title: "Website Translation",
    description:
      "Comprehensive website localization services to help your business reach global audiences effectively.",
    features: [
      "SEO optimization",
      "Cultural adaptation",
      "Responsive design",
      "CMS integration",
    ],
  },
  {
    id: "cms-translation",
    title: "CMS Translation",
    description:
      "Seamless integration with popular content management systems for efficient multilingual content workflow.",
    features: [
      "WordPress integration",
      "Drupal compatibility",
      "Custom CMS support",
      "Automated workflows",
    ],
  },
];

export default function Services() {
  const [hoveredService, setHoveredService] = useState<string | null>(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="relative py-24 sm:py-32 overflow-hidden bg-background">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/4 w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            className="mx-auto max-w-2xl text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Badge
                variant="outline"
                className="mb-4 bg-primary/10 border-primary/20 hover:bg-primary/20 transition-colors text-foreground"
              >
                Our Services
              </Badge>
            </motion.div>
            <motion.h1
              className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl text-balance"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              Our Services
            </motion.h1>
            <motion.p
              className="mt-6 text-lg leading-8 text-muted-foreground text-pretty"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Comprehensive language solutions tailored to your specific
              industry needs and requirements.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Reusable section renderer */}
      {[
        { title: "Audio Visual Services", data: audioVisualServices },
        { title: "Interpretation Services", data: interpretationServices },
        { title: "Legal Certification Services", data: legalCertificationServices },
        { title: "Transcription Services", data: transcriptionServices },
        { title: "Translation Services", data: translationServices },
      ].map((section) => (
        <section key={section.title} className="py-24 sm:py-32 bg-secondary dark:bg-background/90">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <motion.div
              className="mx-auto max-w-2xl text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
                {section.title}
              </h2>
              <p className="mt-6 text-lg leading-8 text-muted-foreground text-pretty">
                Professional {section.title.toLowerCase()} tailored to your needs
              </p>
            </motion.div>

            <motion.div
              className="grid grid-cols-1 gap-8 lg:grid-cols-2"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {section.data.map((service, index) => (
                <motion.div
                  key={service.id}
                  onHoverStart={() => setHoveredService(service.id)}
                  onHoverEnd={() => setHoveredService(null)}
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="h-full hover:shadow-2xl transition-all duration-500 border-0 bg-gradient-to-br from-background to-muted/20 hover:from-primary/5 hover:to-primary/10 group">
                    <CardHeader>
                      <div className="flex items-center space-x-3">
                        <div className="p-2 bg-gradient-to-br from-primary/10 to-primary/20 rounded-lg group-hover:from-primary/20 group-hover:to-primary/30 transition-all duration-300">
                          <CheckCircle className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <CardTitle className="text-xl group-hover:text-primary transition-colors duration-300">
                            {service.title}
                          </CardTitle>
                          <Badge
                            variant="secondary"
                            className="mt-1 bg-primary/10 text-primary border-primary/20"
                          >
                            {hoveredService === service.id
                              ? "Available"
                              : "Service"}
                          </Badge>
                        </div>
                      </div>
                      <CardDescription className="text-base text-pretty group-hover:text-foreground/80 transition-colors duration-300">
                        {service.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-medium text-sm text-foreground mb-2">
                            Includes:
                          </h4>
                          <ul className="space-y-2">
                            {service.features.map((feature, featureIndex) => (
                              <motion.li
                                key={feature}
                                className="flex items-center text-sm text-muted-foreground group-hover:text-foreground/70 transition-colors duration-300"
                                initial={{ opacity: 0, x: -10 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{
                                  delay: index * 0.1 + featureIndex * 0.05,
                                }}
                              >
                                <CheckCircle className="h-4 w-4 text-primary mr-2 flex-shrink-0" />
                                {feature}
                              </motion.li>
                            ))}
                          </ul>
                        </div>
                        <motion.div
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <Button
                            asChild
                            className="w-full bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 shadow-lg hover:shadow-xl transition-all duration-300"
                          >
                            <Link to="/contact">Get Quote</Link>
                          </Button>
                        </motion.div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      ))}
    </MainLayout>
  );
}
