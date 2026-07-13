export default function ChallengeSolution({
  project,
}) {
  return (
    <section className="section">

      <div className="container challenge-grid">

        <div>
          <h3>
            Challenge
          </h3>

          <p>
            {
              project.challenge
            }
          </p>
        </div>

        <div>
          <h3>
            Solution
          </h3>

          <p>
            {
              project.solution
            }
          </p>
        </div>

      </div>

    </section>
  );
}