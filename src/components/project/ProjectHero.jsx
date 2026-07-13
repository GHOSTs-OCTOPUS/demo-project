export default function ProjectHero({
  project,
}) {
  return (
    <section className="project-hero">

      <div className="container">

        <span>
          {project.category}
        </span>

        <h1>
          {project.title}
        </h1>

        <p>
          {
            project.shortDescription
          }
        </p>

        <img
          src={project.heroImage}
          alt={project.title}
        />

      </div>

    </section>
  );
}