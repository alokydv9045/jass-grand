"use client";

import Image from "next/image";
import { useState } from "react";
import { Check } from "lucide-react";
import GoldButton from "@/components/ui/GoldButton";
import Reveal from "@/components/ui/Reveal";
import type { RoomSuite } from "@/lib/data";
import { cn } from "@/lib/utils";

interface RoomShowcaseCardProps {
  room: RoomSuite;
  index: number;
  whatsappNumber: string;
}

export default function RoomShowcaseCard({
  room,
  index,
  whatsappNumber,
}: RoomShowcaseCardProps) {
  const [selectedImage, setSelectedImage] = useState(room.image);

  const whatsappHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    `Hello Hotel The Jass Grand, I would like to inquire about booking the ${room.name}.`,
  )}`;

  return (
    <Reveal
      delay={index * 0.08}
      className="grid items-center gap-12 border border-white/10 bg-ink-2 p-6 md:p-12 lg:grid-cols-2 lg:gap-16"
    >
      <div className="space-y-4">
        <div className="relative aspect-[16/10] overflow-hidden border border-gold/30 bg-ink">
          <Image
            src={selectedImage}
            alt={room.name}
            fill
            sizes="(max-width: 1024px) 100vw, 45vw"
            className="object-cover transition-opacity duration-500"
          />
        </div>

        <div className="grid grid-cols-3 gap-3">
          {room.galleryImages.map((imgSrc, imgIdx) => {
            const active = selectedImage === imgSrc;
            return (
              <button
                key={imgSrc}
                type="button"
                onClick={() => setSelectedImage(imgSrc)}
                aria-label={`View ${room.name} photo ${imgIdx + 1}`}
                className={cn(
                  "relative aspect-[16/10] overflow-hidden border transition-all",
                  active
                    ? "border-gold opacity-100"
                    : "border-white/10 opacity-60 hover:opacity-95",
                )}
              >
                <Image
                  src={imgSrc}
                  alt={`${room.name} preview ${imgIdx + 1}`}
                  fill
                  sizes="15vw"
                  className="object-cover"
                />
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <p className="label">{room.tagline}</p>
        <h2 className="display mt-4 text-3xl md:text-5xl">{room.name}</h2>
        <p className="mt-6 text-sm leading-8 text-muted">{room.description}</p>

        <div className="mt-8 grid grid-cols-3 gap-4 border-y border-white/10 py-5 text-xs">
          <div>
            <span className="block uppercase tracking-[0.2em] text-muted/70">
              Area
            </span>
            <span className="mt-1 block text-cream">{room.size}</span>
          </div>
          <div>
            <span className="block uppercase tracking-[0.2em] text-muted/70">
              Guests
            </span>
            <span className="mt-1 block text-cream">{room.occupancy}</span>
          </div>
          <div>
            <span className="block uppercase tracking-[0.2em] text-muted/70">
              Starting From
            </span>
            <span className="mt-1 block text-gold">
              {room.ratePerNight} / night
            </span>
          </div>
        </div>

        <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {room.highlights.map((highlight) => (
            <li
              key={highlight}
              className="flex items-center gap-2.5 text-xs text-cream/85"
            >
              <Check size={14} className="text-gold" aria-hidden="true" />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-wrap gap-4">
          <GoldButton
            href={`/contact?suite=${encodeURIComponent(room.name)}`}
            variant="solid"
            icon
          >
            Request Reservation
          </GoldButton>
          <GoldButton href={whatsappHref} external>
            WhatsApp Concierge
          </GoldButton>
        </div>
      </div>
    </Reveal>
  );
}
