import HeroCarousel from "./(component)/Carousel";
import Service from "./(component)/Service";
import CompanyPage from "./(component)/TechCompany";
export default function service() {
  return (
    <div className="">
      <div>
        <HeroCarousel />
        <CompanyPage />
        <Service />
      </div>
    </div>
  );
}
