import { MainLayout } from "@/components/layouts/main-layout";
import { motion } from "framer-motion";
import appTranslationImage from "@/assets/app-translation.jpg";
import backTranslationImage from "@/assets/back-translation.jpg";
import desktopPublishingImage from "@/assets/desktop-publishing.jpg";
import machineTranslationImage from "@/assets/machine-translation.jpg";
import proofreadingImage from "@/assets/proofreading.jpg";
import websiteTranslationImage from "@/assets/website-translation.jpg";
import cmsTranslationImage from "@/assets/cms-translation.jpg";
const TranslationServices = () => {
  const services = [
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
      image: appTranslationImage,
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
      image: backTranslationImage,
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
      image: desktopPublishingImage,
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
      image: machineTranslationImage,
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
      image: proofreadingImage,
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
      image: websiteTranslationImage,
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
      image: cmsTranslationImage,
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
                Translation Services
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Professional translation services that bridge language barriers
                and connect your business with global markets.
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

export default TranslationServices;
