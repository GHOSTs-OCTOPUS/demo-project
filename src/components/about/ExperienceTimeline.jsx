import experienceData from "../../data/experienceData";
import { motion } from "framer-motion";
export default function ExperienceTimeline() {
  return (
    <section className="section">

      <div className="container">

        <div className="section-heading">

          <span>EXPERIENCE</span>

          <h2>
            My professional
            journey so far
          </h2>

          <p>
            A quick look at the roles
            that shaped how I build
            for the web today.
          </p>

        </div>

        <div className="timeline-wrapper">

          {experienceData.map((job, index) => (
            <motion.div initial={{ opacity:0, x:-50,}} whileInView={{ opacity:1, x:0,}} transition={{ once: true,}}
              className="experience-card"
              key={index}
              >

              <div className="experience-top">

                <span className="job-type">
                  {job.type}
                </span>

                <span className="job-date">
                  {job.period}
                </span>

              </div>

              <h3>
                {job.role}
              </h3>

              <h4>
                {job.company}
              </h4>

              <p>
                {job.description}
              </p>

              <div className="skills-list">

                {job.skills.map(
                  (skill, i) => (
                    <span
                      className="skill-tag"
                      key={i}
                    >
                      {skill}
                    </span>
                  )
                )}

              </div>

            </motion.div>
          ))}

        </div>

      </div>

    </section>
  );
}