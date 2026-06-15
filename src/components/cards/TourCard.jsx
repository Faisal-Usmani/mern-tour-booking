import { Link } from "react-router-dom";

export default function TourCard({ tour }) {
  console.log("TourCard",tour)
  return (
    <div className="card">
      <div className="card__header">
        <div className="card__picture">
          <div className="card__picture-overlay" />

          <img
            src={tour.imageCover}
            alt={tour.name}
            className="card__picture-img"
          />
        </div>

        <h3 className="heading-tertirary">
          <span>{tour.name}</span>
        </h3>
      </div>

      <div className="card__details">
        <h4 className="card__sub-heading">
          {tour.duration}
        </h4>

        <p className="card__text">
          {tour.description}
        </p>

        <div className="card__data">
          <svg className="card__icon">
            <use href="/img/icons.svg#icon-map-pin" />
          </svg>
          <span>{tour.location}</span>
        </div>

        <div className="card__data">
          <svg className="card__icon">
            <use href="/img/icons.svg#icon-calendar" />
          </svg>
          <span>{tour.date}</span>
        </div>

        <div className="card__data">
          <svg className="card__icon">
            <use href="/img/icons.svg#icon-flag" />
          </svg>
          <span>{tour.stops}</span>
        </div>

        <div className="card__data">
          <svg className="card__icon">
            <use href="/img/icons.svg#icon-user" />
          </svg>
          <span>{tour.people}</span>
        </div>
      </div>

      <div className="card__footer">
        <p>
          <span className="card__footer-value">
            {tour.price}
          </span>
          <span className="card__footer-text">
            per person
          </span>
        </p>

        <p className="card__ratings">
          <span className="card__footer-value">
            {tour.rating}
          </span>
          <span className="card__footer-text">
            rating ({tour.reviews})
          </span>
        </p>

        <Link
          to={`/tour/${tour.id}`}
          className="btn btn--green btn--small"
        >
          Details
        </Link>
      </div>
    </div>
  );
}