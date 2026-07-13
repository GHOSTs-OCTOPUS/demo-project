import { FiExternalLink } from "react-icons/fi";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function ProjectCard({
  project,
}) {
  return (
    <motion.article 
    className="project-item"
    whileHover={{
      y:-12,
    }}
    transition={{
      duration: 0.3,
    }}>

      <motion.img
        animate={{ y:[0, -15, 0],}}
        transition={{ duration: 4, repeat: Infinity, }}
        src={project.image}
        alt={project.title}
      />

      <div className="project-body">

        <span className="category">
          {project.category}
        </span>

        <h3>
          {project.title}
        </h3>

        <p>
          {project.description}
        </p>

        <div className="tech-stack">

          {project.tech.map(
            (item, index) => (
              <span key={index}>
                {item}
              </span>
            )
          )}

        </div>

        <Link to={`/projects/${project.slug}`}>
          View Case Study
        <FiExternalLink />
        </Link>
          

      </div>

    </motion.article>
  );
}