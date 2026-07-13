import { Link } from "react-router-dom";
import projectsData from "../../data/projectsData";

export default function RelatedProjects({
  currentProject,
}) {

  const related =
    projectsData
      .filter(
        project =>
          project.id !==
          currentProject
      )
      .slice(0, 3);

  return (
    <section className="section">

      <div className="container">

        <h2>
          Related Projects
        </h2>

        <div className="related-grid">

          {related.map(
            project => (
              <Link
                key={project.id}
                to={`/projects/${project.slug}`}
              >
                {project.title}
              </Link>
            )
          )}

        </div>

      </div>

    </section>
  );
}