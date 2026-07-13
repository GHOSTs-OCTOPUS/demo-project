import { FaTimes } from "react-icons/fa";

export default function GraphicLightbox({
  image,
  close
}) {
  if (!image) return null;

  return (
    <div
      className="lightbox"
      onClick={close}
    >

      <button
        className="close-btn"
      >
        <FaTimes />
      </button>

      <img
        src={image.image}
        alt={image.title}
      />

    </div>
  );
}