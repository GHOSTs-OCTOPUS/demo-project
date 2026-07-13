export default function TechStack({
  project,
}) {
  return (
    <section className="section">

      <div className="container">

        <h2>
          Technology Stack
        </h2>

        <div className="stack-list">

          {project.techStack.map(
            (
              tech,
              index
            ) => (
              <span
                key={index}
                className="stack-tag"
              >
                {tech}
              </span>
            )
          )}

        </div>

      </div>

    </section>
  );
}