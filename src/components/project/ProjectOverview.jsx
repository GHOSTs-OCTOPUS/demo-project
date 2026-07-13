export default function ProjectOverview({
  project,
}) {
  return (
    <section className="section">

      <div className="container">

        <h2>
          Project Overview
        </h2>

        <p>
          {project.overview}
        </p>

      </div>

    </section>
  );
}