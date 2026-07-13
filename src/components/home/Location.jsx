export default function Location() {
  return (
    <section className="section">

      <div className="container">

        <div className="section-heading">
          <span>LOCATION</span>

          <h2>
            Based in Rajkot,
            Gujarat
          </h2>

          <p>
            Working with clients
            worldwide.
          </p>
        </div>

        <div className="map-box">

          <iframe
            title="map"
            src="https://maps.google.com/maps?q=rajkot&t=&z=11&ie=UTF8&iwloc=&output=embed"
          />

        </div>

      </div>

    </section>
  );
}