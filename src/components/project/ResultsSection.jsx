export default function ResultsSection({
  project,
}) {
  return (
    <section className="section">

      <div className="container">

        <h2>
          Results
        </h2>

        <ul className="results-list">

          {project.results.map(
            (
              result,
              index
            ) => (
              <li key={index}>
                {result}
              </li>
            )
          )}

        </ul>

      </div>

    </section>
  );
}