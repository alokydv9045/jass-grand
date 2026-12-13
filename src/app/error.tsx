"use client";

import GoldButton from "@/components/ui/GoldButton";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="flex min-h-[80vh] flex-col items-center justify-center bg-ink px-6 text-center">
      <p className="label !tracking-[0.5em]">Unexpected Error</p>
      <h1 className="display mt-6 text-4xl md:text-6xl">
        Something went <em className="text-gold">awry.</em>
      </h1>
      <p className="mt-6 max-w-md text-sm leading-7 text-muted">
        We apologize for the interruption. Please try refreshing the view or
        return to our homepage.
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <GoldButton onClick={reset} variant="solid">
          Try Again
        </GoldButton>
        <GoldButton href="/">Return Home</GoldButton>
      </div>
    </section>
  );
}
