import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import Amenities from "@/components/sections/Amenities";

export const metadata: Metadata = {
  title: "Amenities",
  description: "Explore bespoke hospitality, dining, valet, and suite amenities at Hotel The Jass Grand.",
};

export default function AmenitiesPage() {
  return (
    <>
      <PageHeader
        label="Services"
        title="Amenities"
        subtitle="Every detail calibrated for effortless comfort, privacy, and attentive care."
      />
      <Amenities />
    </>
  );
}
