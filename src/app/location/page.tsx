import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import LocationCard from "@/components/sections/LocationCard";

export const metadata: Metadata = {
  title: "Location",
  description: "Directions and arrival information for Hotel The Jass Grand, Bareilly, Uttar Pradesh.",
};

export default function LocationPage() {
  return (
    <>
      <PageHeader
        label="Find Us"
        title="Location"
        subtitle="Centrally situated in Bareilly for seamless business and leisure arrivals."
      />
      <LocationCard />
    </>
  );
}
