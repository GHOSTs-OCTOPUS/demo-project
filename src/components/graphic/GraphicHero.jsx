import { motion } from "framer-motion";
import { fadeUp } from "../../animations/fadeUp";

export default function GraphicHero() {
  return (
    <motion.section variants={fadeUp} initial="hidden" animate="visible" className="graphic-hero section">

      <div className="container">

        <span className="section-label">
          GRAPHIC DESIGN
        </span>

        <h1>
          Creative visuals that
          communicate clearly
          and attract attention
        </h1>

        <p>
          A collection of social media
          creatives, posters, flyers,
          banners and marketing designs.
        </p>

      </div>

    </motion.section>
  );
}