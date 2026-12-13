import Image from "next/image";
import GoldButton from "@/components/ui/GoldButton";
import { siteConfig } from "@/lib/data";

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] flex-col items-center justify-center bg-ink px-6 text-center">
      <Image
        src={siteConfig.logo}
        alt={siteConfig.brandName}
        width={160}
        height={105}
        className="mb-8 h-20 w-auto object-contain opacity-90"
      />
      <p className="label !tracking-[0.5em]">404 · Page Not Found</p>
      <h1 className="display mt-6 text-[clamp(3rem,8vw,6rem)]">
        Lost in <em className="text-gold">silence.</em>
      </h1>
      <p className="mt-6 max-w-md text-sm leading-7 text-muted">
        The page you are looking for has moved or does not exist. Let us guide
        you back to Hotel The Jass Grand.
      </p>
      <div className="mt-10">
        <GoldButton href="/" variant="solid" icon>
          Return Home
        </GoldButton>
      </div>
    </section>
  );
}
