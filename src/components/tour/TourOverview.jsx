export default function TourOverview({ tour }) {
  return (
    <section className="section-description">
      <div className="overview-box">
        <div>
          <div className="overview-box__group">
            <h2 className="heading-secondary ma-bt-lg">
              Quick facts
            </h2>

            <div className="overview-box__detail">
              <svg className="overview-box__icon">
                <use href="/images/icons.svg#icon-calendar" />
              </svg>

              <span className="overview-box__label">
                Next date
              </span>

              <span className="overview-box__text">
                {tour.nextDate}
              </span>
            </div>

            <div className="overview-box__detail">
              <svg className="overview-box__icon">
                <use href="/images/icons.svg#icon-trending-up" />
              </svg>

              <span className="overview-box__label">
                Difficulty
              </span>

              <span className="overview-box__text">
                {tour.difficulty}
              </span>
            </div>

            <div className="overview-box__detail">
              <svg className="overview-box__icon">
                <use href="/images/icons.svg#icon-user" />
              </svg>

              <span className="overview-box__label">
                Participants
              </span>

              <span className="overview-box__text">
                {tour.participants} people
              </span>
            </div>

            <div className="overview-box__detail">
              <svg className="overview-box__icon">
                <use href="/images/icons.svg#icon-star" />
              </svg>

              <span className="overview-box__label">
                Rating
              </span>

              <span className="overview-box__text">
                {tour.rating} / 5
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="description-box">
        <h2 className="heading-secondary ma-bt-lg">
          About {tour.name}
        </h2>

        <p className="description__text">
          {tour.description}
        </p>
      </div>
    </section>
  );
}