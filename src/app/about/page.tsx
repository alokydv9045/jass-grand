import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import About from "@/components/sections/About";
import Testimonials from "@/components/sections/Testimonials";

export const metadata: Metadata = {
  title: "About",
  description: "Discover the story, heritage, and philosophy of Hotel The Jass Grand in Bareilly.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        label="Our Story"
        title="About"
        subtitle="A sanctuary of quiet luxury, warm service, and enduring architectural calm."
      />
      <About />
      <Testimonials />
    </>
  );
}
