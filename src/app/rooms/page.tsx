import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import RoomShowcaseCard from "@/components/sections/RoomShowcaseCard";
import { rooms, siteConfig } from "@/lib/data";

export const metadata: Metadata = {
  title: "Rooms & Suites",
  description:
    "Explore Deluxe King Rooms, Executive Suites, and The Jass Presidential Suite in Bareilly.",
};

export default function RoomsPage() {
  return (
    <>
      <PageHeader
        label="Accommodations"
        title="Rooms & Suites"
        subtitle="Refined proportions, warm wood textures, and acoustic serenity."
      />

      <section className="bg-ink px-5 py-16 sm:px-10 sm:py-24 md:px-16 lg:px-24 xl:px-[150px] xl:py-32">
        <div className="mx-auto max-w-[1500px] space-y-24">
          {rooms.map((room, index) => (
            <RoomShowcaseCard
              key={room.id}
              room={room}
              index={index}
              whatsappNumber={siteConfig.whatsapp}
            />
          ))}
        </div>
      </section>
    </>
  );
}
