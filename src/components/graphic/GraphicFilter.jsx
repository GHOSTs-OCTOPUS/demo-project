const categories = [
  "All",
  "Social Media",
  "Poster",
  "Banner",
  "Flyer",
  "Thumbnail"
];

export default function GraphicFilter({
  selected,
  setSelected
}) {
  return (
    <div className="graphic-filter">

      {categories.map((item) => (
        <button
          key={item}
          onClick={() =>
            setSelected(item)
          }
          className={
            selected === item
              ? "filter-btn active"
              : "filter-btn"
          }
        >
          {item}
        </button>
      ))}

    </div>
  );
}