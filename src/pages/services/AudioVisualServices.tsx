import { MainLayout } from "@/components/layouts/main-layout";
import { motion } from "framer-motion";
import subtitlingImage from "@/assets/subtitling.jpg";
import voiceOverImage from "@/assets/voice-over.jpg";
import dubbingImage from "@/assets/dubbing.jpg";

const AudioVisualServices = () => {
  const services = [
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
      image: subtitlingImage,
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
      image: voiceOverImage,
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
      image: dubbingImage,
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
                Audio Visual Services
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Comprehensive audio-visual localization services to bring your
                multimedia content to global audiences.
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

export default AudioVisualServices;
