import { motion } from "framer-motion";
import { fadeUp } from "../../animations/fadeUp";

export default function ProjectsHero() {
  return (
    <motion.section variants={fadeUp} initial="hidden" animate="visible" className="projects-hero section">
      <div className="container">

        <span className="section-label">
          PROJECTS
        </span>

        <h1>
          Explore my work and
          see how ideas become
          digital experiences
        </h1>

        <p>
          A collection of websites,
          products and creative solutions
          built for clients and personal
          projects.
        </p>

      </div>
    </motion.section>
  );
}