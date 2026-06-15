export default function TourPictures({ tour }) {
  console.log("TourImages",tour) 
  return (
    
    <section className="section-pictures">
      {tour.images?.map((image, index) => (
        
        <div className="picture-box" key={index}>
          <img
            className={`picture-box__img picture-box__img--${index + 1}`}
            src={`/images/tours/${image}`}
            alt={tour.name}
          />
        </div>
      ))}
    </section>
  );
}