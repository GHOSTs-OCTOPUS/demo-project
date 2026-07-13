import { motion } from "framer-motion";
import { fadeUp } from "../../animations/fadeUp";

export default function AboutHero() {
  return (
    <motion.section variants={ fadeUp } initial="hidden" animate="visible" className="about-hero section">
      <div className="container">

        <span className="section-label">
          ABOUT ME
        </span>

        <h1 className="about-title">
          I build websites and digital
          experiences that feel
          <span>
            thoughtful, modern,
            and useful
          </span>
        </h1>

        <p className="about-description">
          I'm Jay Ramoliya, a freelance web developer
          based in Rajkot, focused on building clean,
          responsive and conversion-aware websites
          for businesses, brands and modern ideas.
        </p>

      </div>
    </motion.section>
  );
}