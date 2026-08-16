import { MainLayout } from "@/components/layouts/main-layout";
import { motion } from "framer-motion";
import notarisedTranslationImage from "@/assets/notarised-translation.jpg";
import certifiedTranslationImage from "@/assets/certified-translation.jpg";
import apostilleTranslationImage from "@/assets/apostille-translation.jpg";
import patentFilingImage from "@/assets/patent-filing.jpg";

const LegalCertificationServices = () => {
  const services = [
    {
      id: "notarised",
      title: "Notarised Translation",
      description: "Official notarised translations for legal documents requiring notarial certification and authentication.",
      features: ["Official notarization", "Legal validity", "Government acceptance", "Certified translators"],
      image: notarisedTranslationImage,
    },
    {
      id: "certified",
      title: "Certified Translation",
      description: "Certified translation services for official documents with translator's certification and signature.",
      features: ["Translator certification", "Official stamp", "Legal compliance", "Multiple languages"],
      image: certifiedTranslationImage,
    },
    {
      id: "apostille",
      title: "Apostille Translation",
      description: "Apostille translation services for international document authentication and recognition.",
      features: ["International validity", "Hague Convention compliance", "Government processing", "Global acceptance"],
      image: apostilleTranslationImage,
    },
    {
      id: "patent",
      title: "Patent Filing",
      description: "Specialized patent translation and filing services for intellectual property protection globally.",
      features: ["Technical expertise", "Patent office compliance", "Multiple jurisdictions", "IP protection"],
      image: patentFilingImage,
    }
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
              Legal & Certification Services
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Official translation and certification services for legal documents and international compliance.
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
                <div className={`grid md:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'md:grid-flow-col-dense' : ''
                }`}>
                  <div className={index % 2 === 1 ? 'md:col-start-2' : ''}>
                    <h2 className="text-3xl font-bold text-primary mb-4">
                      {service.title}
                    </h2>
                    <p className="text-lg text-muted-foreground mb-6">
                      {service.description}
                    </p>
                    <ul className="space-y-2">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center text-muted-foreground">
                          <div className="w-2 h-2 bg-primary rounded-full mr-3" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className={`rounded-2xl overflow-hidden ${
                    index % 2 === 1 ? 'md:col-start-1' : ''
                  }`}>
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
    </div></MainLayout>
  );
};

export default LegalCertificationServices;