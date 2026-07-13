export default function ProjectGallery({
  project,
}) {
  return (
    <section className="section">

      <div className="container">

        <h2>
          Gallery
        </h2>

        <div className="gallery-grid">

          {project.gallery.map(
            (
              image,
              index
            ) => (
              <img
                key={index}
                src={image}
                alt={`Screenshot ${index}`}
              />
            )
          )}

        </div>

      </div>

    </section>
  );
}