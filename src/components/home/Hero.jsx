import { FiArrowRight } from "react-icons/fi";
import { motion } from "framer-motion";
import { fadeUp } from "../../animations/fadeUp";
import {Typewriter} from "react-simple-typewriter";

export default function Hero() {
  return (
    <motion.section variants={fadeUp} initial="hidden" animate="visible" className="hero section">
      <div className="container">

        <span className="hero-badge">
          <span className="hero-indicator"></span> 
          Available for freelance projects
        </span>

        <h1 className="hero-title">
          Building modern websites
          that actually<span> grow businesses</span>
        </h1>
        <h3>
          Crafted by {" "}
          <span className="typed-text">
            <Typewriter
              words={[
               ' "Vikas Kole" ',
               ' "Freelance MERN Stack Developer" ',
               ' "UI-focused Creator" ',
               ' "for startups and founders." ',
              ]}
              loop={true}
              cursor
              cursorStyle="|"
              typeSpeed={80}
              deleteSpeed={50}
              delaySpeed={2000}
            />
          </span>
        </h3>

        <p className="hero-text">
          Crafted by UI-focused creator.
          I create fast, conversion-oriented
          websites and web apps for
          businesses and founders.
        </p>

        <div className="hero-buttons">
          <a
            href="/projects"
            className="btn-primary"
          >
            Explore My Work
          </a>

          <a
            href="/contact"
            className="btn-outline"
          >
            Let's Work Together
            <FiArrowRight />
          </a>

        </div>

      </div>
    </motion.section>
  );
}