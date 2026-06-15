import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import TourCard from "../components/cards/TourCard";

import tours from "../../data/tours";

export default function Home() {
  console.log("Homeee",tours)
  return (
    <>
  

      <section className="overview">
        <div className="card-container">
          {tours.map((tour) => (
            <TourCard
              key={tour.id}
              tour={tour}
            />
          ))}
        </div>
      </section>

      
    </>
  );
}