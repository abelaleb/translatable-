import { MainLayout } from "@/components/layouts/main-layout";
import { motion } from "framer-motion";
import financialTranscriptionImage from "@/assets/financial-transcription.jpg";
import insuranceTranscriptionImage from "@/assets/insurance-transcription.jpg";
import legalTranscriptionImage from "@/assets/legal-transcription.jpg";
import mediaTranscriptionImage from "@/assets/media-transcription.jpg";
import medicalTranscriptionImage from "@/assets/medical-transcription.jpg";
import publicSectorTranscriptionImage from "@/assets/public-sector-transcription.jpg";

const TranscriptionServices = () => {
  const services = [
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
      image: financialTranscriptionImage,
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
      image: insuranceTranscriptionImage,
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
      image: legalTranscriptionImage,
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
      image: mediaTranscriptionImage,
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
      image: medicalTranscriptionImage,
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
      image: publicSectorTranscriptionImage,
    },
  ];

  return (
    <MainLayout>
      <div className="min-h-screen bg-background sm:pt-32">
        <main className="py-6">
          <div className="max-w-7xl mx-auto px-6">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h1 className="text-5xl font-bold bg-nav-gradient bg-clip-text text-foreground mb-6">
                Transcription Services
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Professional transcription services that convert audio and video
                content into accurate, formatted text.
              </p>
            </motion.div>

            {/* Services Grid */}
            <div className="space-y-16">
              {services.map((service, index) => (
                <motion.section
                  key={service.id}
                  id={service.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="scroll-mt-24"
                >
                  <div
                    className={`grid md:grid-cols-2 gap-12 items-center ${
                      index % 2 === 1 ? "md:grid-flow-col-dense" : ""
                    }`}
                  >
                    <div className={index % 2 === 1 ? "md:col-start-2" : ""}>
                      <h2 className="text-3xl font-bold text-primary mb-4">
                        {service.title}
                      </h2>
                      <p className="text-lg text-muted-foreground mb-6">
                        {service.description}
                      </p>
                      <ul className="space-y-2">
                        {service.features.map((feature, featureIndex) => (
                          <li
                            key={featureIndex}
                            className="flex items-center text-muted-foreground"
                          >
                            <div className="w-2 h-2 bg-primary rounded-full mr-3" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div
                      className={`rounded-2xl overflow-hidden ${
                        index % 2 === 1 ? "md:col-start-1" : ""
                      }`}
                    >
                      <img 
                        src={service.image} 
                        alt={`${service.title} illustration`}
                        className="w-full h-64 object-cover"
                      />
                    </div>
                  </div>
                </motion.section>
              ))}
            </div>
          </div>
        </main>
      </div>
    </MainLayout>
  );
};

export default TranscriptionServices;
