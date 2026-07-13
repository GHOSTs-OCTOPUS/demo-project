export default function GraphicCard({
  item,
  onClick
}) {
  return (
    <div
      className="graphic-card"
      onClick={() =>
        onClick(item)
      }
    >

      <img
        src={item.image}
        alt={item.title}
      />

      <div className="graphic-overlay">

        <h3>
          {item.title}
        </h3>

        <span>
          {item.category}
        </span>

      </div>

    </div>
  );
}