const categories = [
  "All",
  "Healthcare",
  "Medical",
  "Portfolio",
  "Business",
  "Landing Page",
];

export default function ProjectsFilter({
  selected,
  onChange,
}) {
  return (
    <div className="filter-group">

      {categories.map((category) => (
        <button
          key={category}
          className={
            selected === category
              ? "filter-btn active"
              : "filter-btn"
          }
          onClick={() =>
            onChange(category)
          }
        >
          {category}
        </button>
      ))}

    </div>
  );
}