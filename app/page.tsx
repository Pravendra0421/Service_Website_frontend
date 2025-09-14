import HeroCarousel from "./(component)/Carousel";
import Service from "./(component)/Service";
import CompanyPage from "./(component)/TechCompany";
import Portfolio from "./(component)/Portfolio";
export default function service() {
  return (
    <div className="">
      <div>
        <HeroCarousel />
        <CompanyPage />
        <Portfolio/>
        <Service />
      </div>
    </div>
  );
}
