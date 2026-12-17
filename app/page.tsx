import { Hero } from "@/components/sections/Hero";
import { PopularDishes } from "@/components/sections/PopularDishes";
import { AboutPreview } from "@/components/sections/AboutPreview";
import { Offers } from "@/components/sections/Offers";
import { Testimonials } from "@/components/sections/Testimonials";
import { GalleryPreview } from "@/components/sections/GalleryPreview";
import { Visit } from "@/components/sections/Visit";
import { ReserveBanner } from "@/components/sections/ReserveBanner";

export default function HomePage() {
  return (
    <>
      <Hero />
      <PopularDishes />
      <AboutPreview />
      <Offers />
      <Testimonials />
      <GalleryPreview />
      <Visit />
      <ReserveBanner />
    </>
  );
}
