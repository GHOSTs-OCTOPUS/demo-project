import { motion } from "framer-motion";
import { fadeUp } from "../../animations/fadeUp";

export default function ContactHero() {
  return (
    <motion.section variants={fadeUp} initial="hidden" animate="visible" className="contact-hero section">
      <div className="container">

        <span className="section-label">
          CONTACT
        </span>

        <h1>
          Let's discuss your
          next project
        </h1>

        <p>
          Whether you need a website,
          redesign, landing page or
          custom web solution,
          I'd love to hear from you.
        </p>

      </div>
    </motion.section>
  );
}