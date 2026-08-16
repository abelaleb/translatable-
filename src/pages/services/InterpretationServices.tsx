import { MainLayout } from "@/components/layouts/main-layout";
import { motion } from "framer-motion";
import remoteVideoImage from "@/assets/remote-video.jpg";
import phoneInterpretationImage from "@/assets/phone-interpretation.jpg";
import conferenceInterpretationImage from "@/assets/conference-interpretation.jpg";
import consecutiveInterpretationImage from "@/assets/consecutive-interpretation.jpg";
import courtInterpretationImage from "@/assets/court-interpretation.jpg";
import policeInterpretationImage from "@/assets/police-interpretation.jpg";
import nhsInterpretationImage from "@/assets/nhs-interpretation.jpg";

const InterpretationServices = () => {
  const services = [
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
      image: remoteVideoImage,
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
      image: phoneInterpretationImage,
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
      image: conferenceInterpretationImage,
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
      image: consecutiveInterpretationImage,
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
      image: courtInterpretationImage,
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
      image: policeInterpretationImage,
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
      image: nhsInterpretationImage,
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
                Interpretation Services
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Real-time interpretation services that facilitate clear
                communication across language barriers.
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

export default InterpretationServices;
