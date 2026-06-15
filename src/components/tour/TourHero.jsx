export default function TourHero({ tour }) {
  console.log("TourHero",`/images/tours/${tour.imageCover}`)
  return (
    <section className="section-header">
      <div className="header__hero">
        <div className="header__hero-overlay">
          &nbsp;
        </div>

        <img
          className="header__hero-img"
          src={`/images/tours/${tour.imageCover}`}
          alt={tour.name}
        />
      </div>

      <div className="heading-box">
        <h1 className="heading-primary">
          <span>{tour.name}</span>
        </h1>

        <div className="heading-box__group">
          <div className="heading-box__detail">
            <svg className="heading-box__icon">
              <use href="/images/icons.svg#icon-clock" />
            </svg>

            <span className="heading-box__text">
              {tour.duration}
            </span>
          </div>

          <div className="heading-box__detail">
            <svg className="heading-box__icon">
              <use href="/images/icons.svg#icon-map-pin" />
            </svg>

            <span className="heading-box__text">
              {tour.location}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}