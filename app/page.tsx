import HeroSection from "../components/HeroSection";
import SearchBox from "../components/SearchBox";
import StatsSection from "../components/StatsSection";
import FeaturedRoles from "../components/FeaturedRoles";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <HeroSection />

      <SearchBox />

      <StatsSection />

      <FeaturedRoles />

      <Footer />
    </>
  );
}