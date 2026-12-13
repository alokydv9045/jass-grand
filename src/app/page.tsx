import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Amenities from "@/components/sections/Amenities";
import GalleryCarousel from "@/components/sections/GalleryCarousel";
import Testimonials from "@/components/sections/Testimonials";
import LocationCard from "@/components/sections/LocationCard";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Amenities />
      <GalleryCarousel />
      <Testimonials />
      <LocationCard />
    </>
  );
}
