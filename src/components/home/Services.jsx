import {
  FaCode,
  FaServer,
  FaPaintBrush,
  FaPuzzlePiece
} from "react-icons/fa";

import { motion } from "framer-motion";

import {
  staggerContainer,
} from "../../animations/staggerContainer";

import {
  fadeUp,
} from "../../animations/fadeUp";

const services = [
  {
    icon: <FaCode />,
    title: "Frontend Development",
    tech: "React • Next.js • Tailwind",
  },
  {
    icon: <FaServer />,
    title: "Backend & Database",
    tech: "Node.js • MongoDB • APIs",
  },
  {
    icon: <FaPaintBrush />,
    title: "UI / UX Design",
    tech: "Figma • Wireframing",
  },
  {
    icon: <FaPuzzlePiece />,
    title: "Tools & Integrations",
    tech: "CMS • APIs • Automation",
  },
];

export default function Services() {
  return (
    <motion.section variants={fadeUp} initial="hidden" animate="visible" className="section">

      <div className="container">

        <div className="section-heading">
          <span>SERVICES</span>

          <h2>
            Built with modern tools
            for real-world results
          </h2>
        </div>

        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" className="services-grid">

          {services.map((service, i) => (
            <div
              key={i}
              className="service-card"
            >
              <div className="service-icon">
                {service.icon}
              </div>

              <h3>{service.title}</h3>

              <p>{service.tech}</p>
            </div>
          ))}

        </motion.div>

      </div>

    </motion.section>
  );
}