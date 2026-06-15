import { useParams } from "react-router-dom";
import tours from "../../data/tours";
import TourHero from "../components/tour/TourHero";
import TourOverview from "../components/tour/TourOverview";
import TourPictures from "../components/tour/TourPictures";
import TourMap from "../components/tour/TourMap";
import TourReviews from "../components/tour/TourReviews";
import TourCTA from "../components/tour/TourCTA";

export default function TourDetails() {
   const { id } = useParams();

  const tour = tours.find(
    (tour) => tour.id === Number(id)
  );

  if (!tour) {
    return <h1>Tour not found</h1>;
  }

  return (
    <>
      <TourHero tour={tour} />
      <TourOverview tour={tour} />
      <TourPictures tour={tour} />
      <TourMap locations={tour.location} />
      <TourReviews tour={tour} />
      <TourCTA tour={tour} />  
    </>
  );
}