export default function TourCTA({ tour }) {
  console.log("CTA",tour.images?.[0])
  return (
    <section className="section-cta">
      <div className="cta">
        <div className="cta__img cta__img--logo">
          <img
            src="/images/logo-white.png"
            alt="Natours Logo"
          />
        </div>

        <img
          className="cta__img cta__img--1"
          src={`/images/tours/${tour.images?.[0]}`}
          alt=""
        />

        <img
          className="cta__img cta__img--2"
          src={`/images/tours/${tour.images?.[1]}`}
          alt=""
        />

        <div className="cta__content">
          <h2 className="heading-secondary">
            What are you waiting for?
          </h2>

          <p className="cta__text">
            {tour.duration}. 1 adventure.
            Infinite memories.
          </p>

          <button className="btn btn--green">
            Book tour now!
          </button>
        </div>
      </div>
    </section>
  );
}