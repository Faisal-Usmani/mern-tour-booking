export default function TourReviews({ tour }) {
  return (
    <section className="section-reviews">
      <div className="reviews">
        {tour.reviews?.map((review) => (
          <div
            className="reviews__card"
            key={review.id}
          >
            <div className="reviews__avatar">
              <img
                className="reviews__avatar-img"
                src={review.photo}
                alt={review.user}
              />

              <h6 className="reviews__user">
                {review.user}
              </h6>
            </div>

            <p className="reviews__text">
              {review.review}
            </p>

            <div className="reviews__rating">
              {[...Array(5)].map((_, index) => (
                <svg
                  key={index}
                  className={`reviews__star ${
                    index < review.rating
                      ? "reviews__star--active"
                      : "reviews__star--inactive"
                  }`}
                >
                  <use href="/images/icons.svg#icon-star" />
                </svg>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}