const projects = [
  {
    title: "Hanumant Health Care",
    image:
      "/projects/project1.jpg",
    description:
      "Healthcare website with booking system.",
  },
  {
    title: "Homeopathy Forever",
    image:
      "/projects/project2.jpg",
    description:
      "Professional clinic website.",
  },
];

export default function FeaturedProjects() {
  return (
    <section className="section">

      <div className="container">

        <div className="section-heading">
          <span>FEATURED WORK</span>

          <h2>
            A closer look at
            some work I've built
            for clients
          </h2>
        </div>

        <div className="project-grid">

          {projects.map((project, index) => (
            <article
              key={index}
              className="project-card"
            >
              <img
                src={project.image}
                alt={project.title}
              />

              <div className="project-content">

                <h3>
                  {project.title}
                </h3>

                <p>
                  {project.description}
                </p>

                <button className="btn-outline">
                  View Project
                </button>

              </div>
            </article>
          ))}

        </div>

      </div>

    </section>
  );
}