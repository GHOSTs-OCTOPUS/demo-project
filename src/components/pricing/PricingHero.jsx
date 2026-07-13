import { motion } from "framer-motion";
import { fadeUp } from "../../animations/fadeUp";

export default function PricingHero() {
  return (
    <motion.section variants={fadeUp} initial="hidden" animate="visible" className="pricing-hero section">

      <div className="container">

        <span className="section-label">
          PRICING
        </span>

        <h1>
          Flexible pricing for
          businesses of every size
        </h1>

        <p>
          Transparent packages designed
          to help you launch and grow
          online confidently.
        </p>

      </div>

    </motion.section>
  );
}