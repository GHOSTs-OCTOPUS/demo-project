const stats = [
  {
    number: "3+",
    label: "Years of Experience",
  },
  {
    number: "48+",
    label: "Projects Built",
  },
  {
    number: "9+",
    label: "Happy Clients",
  },
];

export default function Stats() {
  return (
    <section className="stats">
      <div className="container">

        <div className="stats-grid">

          {stats.map((item, index) => (
            <div
              className="stat-card"
              key={index}
            >
              <h3>{item.number}</h3>
              <p>{item.label}</p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}