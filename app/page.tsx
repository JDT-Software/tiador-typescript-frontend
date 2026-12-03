import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { About } from "@/components/About";
import { Gallery } from "@/components/Gallery";
import { Contact } from "@/components/Contact";
import { MotionScope } from "@/components/MotionScope";
import { GALLERY } from "@/lib/data";

export default function HomePage() {
  return (
    <MotionScope>
      <Hero />
      <Services />
      <About />
      <Gallery images={GALLERY} />
      <Contact />
    </MotionScope>
  );
}
