import { testimonials } from "@/data/testimonials";
import { content } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TestimonialSlider } from "@/components/sections/TestimonialSlider";

export function Testimonials() {
  if (!testimonials.length) return null;
  const c = content.home.testimonials;
  return (
    <section className="section section-alt">
      <div className="container">
        <SectionHeading eyebrow={c.eyebrow} title={c.title} />
        <TestimonialSlider items={testimonials} />
      </div>
    </section>
  );
}
