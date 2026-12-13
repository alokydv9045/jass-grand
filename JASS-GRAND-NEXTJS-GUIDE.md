# Jass Grand: Next.js Luxury Hotel Website (Step-by-Step Guide)

Reference: https://jass-grand.vercel.app (screenshots ke basis par)
Stack: **Next.js 15 (App Router) + TypeScript + Tailwind CSS + shadcn/ui + Framer Motion + Lucide Icons**

---

## 1. Reference se design analysis

Screenshots se jo cheezein nikli hain:

| Cheez | Reference mein kya hai |
|---|---|
| **Mood** | Dark luxury, gold accents, bahut saara khali space, elegant serif headings |
| **Background** | Near-black (`#0a0a0a` / `#111111`) |
| **Accent (gold)** | Approx `#C9A961` |
| **Text** | Cream/white (`#F5F0E6`) headings, muted grey (`#A8A39A`) body |
| **Heading font** | Cormorant Garamond, **UPPERCASE**, light weight, bade size (80-110px) |
| **Body/Label font** | Montserrat, small caps-style labels, **wide letter-spacing** (0.3em+) |
| **Buttons** | Outline buttons (1px gold border, transparent) + ek solid gold button (Get Directions) |
| **Borders** | Patli 1px lines, gold ya white 10-20% opacity |
| **Cards/Images** | Sharp corners (no rounded), thin gold border on active gallery image |
| **Hero** | Full-screen photo + dark overlay, heading ki 2 lines: pehli white, doosri gold |

### Page sections (reference ke order mein)

1. **Navbar**: `JG` logo (left), About / Amenities / Gallery / Location (center), `CONTACT US` outline button (right), neeche 1px line
2. **Hero**: "WELCOME TO JASS GRAND", `EXPERIENCE` (white) + `TIMELESS LUXURY` (gold), `DISCOVER MORE` button, bottom row: "EXCEPTIONAL HOSPITALITY" / scroll arrow / `01 — 07` slide counter
3. **About**: left mein tall image (caption box "JASS GRAND / Experience Elegance" gold vertical line ke saath), right mein "DISCOVER JASS GRAND", gold line, bada heading `A PLACE WHERE ELEGANCE MEETS` + *EXPERIENCE.* (italic gold), 2 paragraphs, neeche strip "JASS GRAND" ........ "HOSPITALITY · ELEGANCE · EXPERIENCE"
4. **Amenities** (nav mein hai, screenshot mein nahi dikha; neeche suggested design diya hai)
5. **Gallery carousel**: center mein bada image (gold border, "JASS GRAND / EXPLORE THE DETAILS ↗"), dono side mein chhote dimmed images, neeche `‹  01 ──── 05  ›`
6. **Location**: heading "...ELEGANCE.", paragraph, 2-column card: left mein icon box + "OUR LOCATION" + "HOTEL THE JASS GRAND" + "Bareilly, Uttar Pradesh, India" + gold `GET DIRECTIONS ↗` button, right mein Google Map
7. **Contact** (button se link): form + details
8. **Footer**

---

## 2. Project setup

```bash
npx create-next-app@latest jass-grand --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"
cd jass-grand

# Animation + icons
npm i framer-motion lucide-react lenis clsx tailwind-merge

# shadcn/ui
npx shadcn@latest init
npx shadcn@latest add button input textarea sheet dialog label sonner
```

shadcn init mein: Style = **New York**, Base color = **Neutral**, CSS variables = **Yes**.

---

## 3. Folder structure

```
src/
├─ app/
│  ├─ layout.tsx
│  ├─ page.tsx              # Home (Hero, About, Amenities preview, Gallery, Location)
│  ├─ about/page.tsx
│  ├─ amenities/page.tsx
│  ├─ gallery/page.tsx
│  ├─ location/page.tsx
│  ├─ contact/page.tsx
│  ├─ template.tsx          # page transition
│  └─ globals.css
├─ components/
│  ├─ layout/ Navbar.tsx, Footer.tsx, SmoothScroll.tsx, MobileMenu.tsx
│  ├─ sections/ Hero.tsx, About.tsx, Amenities.tsx, GalleryCarousel.tsx, LocationCard.tsx
│  └─ ui/ (shadcn) + Reveal.tsx, GoldButton.tsx, SectionLabel.tsx
├─ lib/ utils.ts, data.ts, motion.ts
└─ public/images/ ...
```

---

## 4. Step 1: Fonts + Design tokens

**`src/app/layout.tsx`**

```tsx
import type { Metadata } from "next";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/layout/SmoothScroll";
import { Toaster } from "@/components/ui/sonner";

const serif = Cormorant_Garamond({
  subsets: ["latin"], weight: ["300", "400", "500"],
  style: ["normal", "italic"], variable: "--font-serif",
});
const sans = Montserrat({
  subsets: ["latin"], weight: ["300", "400", "500"], variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Hotel The Jass Grand | Bareilly",
  description: "Experience timeless luxury at Jass Grand, Bareilly.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body className="bg-ink text-cream font-sans antialiased">
        <SmoothScroll>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </SmoothScroll>
        <Toaster />
      </body>
    </html>
  );
}
```

**`src/app/globals.css`** (Tailwind v4 style; v3 mein ye colors `tailwind.config.ts` ke `extend.colors` mein daalo)

```css
@import "tailwindcss";

@theme {
  --color-ink: #0a0a0a;
  --color-ink-2: #111111;
  --color-gold: #c9a961;
  --color-gold-soft: #e0c88a;
  --color-cream: #f5f0e6;
  --color-muted: #a8a39a;
  --font-serif: var(--font-serif);
  --font-sans: var(--font-sans);
}

html { scroll-behavior: auto; }
::selection { background: #c9a961; color: #0a0a0a; }

.label {            /* "DISCOVER JASS GRAND" jaisa chhota label */
  @apply font-sans text-[11px] uppercase tracking-[0.35em] text-gold;
}
.display {          /* bade serif headings */
  @apply font-serif font-light uppercase leading-[1.05] tracking-tight;
}
```

---

## 5. Step 2: Reusable motion helpers

**`src/lib/motion.ts`**

```ts
export const ease = [0.22, 1, 0.36, 1] as const;

export const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: (d = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.9, ease, delay: d } }),
};

export const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};
```

**`src/components/ui/Reveal.tsx`** (scroll par fade-up)

```tsx
"use client";
import { motion } from "framer-motion";
import { fadeUp } from "@/lib/motion";

export default function Reveal({
  children, delay = 0, className,
}: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      variants={fadeUp} custom={delay}
      initial="hidden" whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
```

**`src/components/layout/SmoothScroll.tsx`** (Lenis: reference jaisa buttery scroll)

```tsx
"use client";
import { useEffect } from "react";
import Lenis from "lenis";

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.2, smoothWheel: true });
    let raf: number;
    const loop = (t: number) => { lenis.raf(t); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); lenis.destroy(); };
  }, []);
  return <>{children}</>;
}
```

**`src/app/template.tsx`** (har page par fade transition)

```tsx
"use client";
import { motion } from "framer-motion";
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}
```

**`src/components/ui/GoldButton.tsx`**

```tsx
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import clsx from "clsx";

export default function GoldButton({
  href, children, variant = "outline", icon = false,
}: { href: string; children: React.ReactNode; variant?: "outline" | "solid"; icon?: boolean }) {
  return (
    <Link href={href} className={clsx(
      "group inline-flex items-center gap-3 px-9 py-4 text-[11px] uppercase tracking-[0.3em] transition-all duration-500",
      variant === "outline"
        ? "border border-gold/70 text-cream hover:bg-gold hover:text-ink"
        : "bg-gold text-ink hover:bg-gold-soft"
    )}>
      {children}
      {icon && <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />}
    </Link>
  );
}
```

---

## 6. Step 3: Data file

**`src/lib/data.ts`**

```ts
export const nav = [
  { label: "About", href: "/about" },
  { label: "Amenities", href: "/amenities" },
  { label: "Gallery", href: "/gallery" },
  { label: "Location", href: "/location" },
];

export const heroSlides = [
  { src: "/images/hero-corridor.jpg" },
  { src: "/images/lobby.jpg" },
  { src: "/images/room-1.jpg" },
  // ... 7 tak (counter "01 — 07")
];

export const gallery = [
  { src: "/images/entrance.jpg", alt: "Hotel entrance" },
  { src: "/images/lounge.jpg", alt: "Lounge with Buddha mural" },
  { src: "/images/room-1.jpg", alt: "Deluxe room" },
  { src: "/images/corridor.jpg", alt: "Corridor" },
  { src: "/images/reception.jpg", alt: "Reception" },
];

export const amenities = [
  { icon: "Wifi", title: "High-Speed Wi-Fi", text: "Seamless connectivity across every room." },
  { icon: "BedDouble", title: "Luxury Rooms", text: "Plush bedding, warm lighting, quiet comfort." },
  { icon: "UtensilsCrossed", title: "Dining", text: "Curated multi-cuisine experience." },
  { icon: "Car", title: "Parking", text: "Secure on-site parking." },
  { icon: "ConciergeBell", title: "24/7 Service", text: "Round-the-clock front desk assistance." },
  { icon: "Snowflake", title: "Air Conditioning", text: "Climate-controlled comfort." },
];

export const location = {
  name: "Hotel The Jass Grand",
  city: "Bareilly, Uttar Pradesh, India",
  // Google Maps se apna asli embed URL yahan paste karo (Share > Embed a map)
  mapEmbed: "https://www.google.com/maps/embed?pb=PASTE_YOUR_EMBED_HERE",
  directions: "https://www.google.com/maps/search/?api=1&query=Hotel+The+Jass+Grand+Bareilly",
};
```

---

## 7. Step 4: Navbar (transparent, scroll par blur)

**`src/components/layout/Navbar.tsx`**

```tsx
"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { nav } from "@/lib/data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on(); window.addEventListener("scroll", on);
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-500 ${
        scrolled ? "bg-ink/80 backdrop-blur-md border-white/10" : "border-white/10 bg-transparent"}`}
    >
      <div className="mx-auto flex h-[88px] max-w-[1500px] items-center justify-between px-6 md:px-16">
        <Link href="/" className="font-serif text-4xl text-gold">JG</Link>

        <nav className="hidden md:flex gap-12">
          {nav.map((n) => (
            <Link key={n.href} href={n.href}
              className="group relative text-[11px] uppercase tracking-[0.3em] text-cream">
              {n.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold transition-all duration-500 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        <Link href="/contact"
          className="hidden md:block border border-gold/70 px-8 py-4 text-[11px] uppercase tracking-[0.3em] transition hover:bg-gold hover:text-ink">
          Contact Us
        </Link>

        <button className="md:hidden text-gold" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }}
          className="md:hidden bg-ink px-6 pb-8">
          {[...nav, { label: "Contact", href: "/contact" }].map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)}
              className="block border-b border-white/10 py-4 text-xs uppercase tracking-[0.3em]">
              {n.label}
            </Link>
          ))}
        </motion.div>
      )}
    </motion.header>
  );
}
```

---

## 8. Step 5: Hero (slideshow + parallax + counter)

**`src/components/sections/Hero.tsx`**

```tsx
"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import GoldButton from "@/components/ui/GoldButton";
import { heroSlides } from "@/lib/data";

const line = {
  hidden: { y: "110%" },
  show: (i: number) => ({ y: 0, transition: { duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.4 + i * 0.15 } }),
};

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [i, setI] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-15%"]);

  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % heroSlides.length), 6000);
    return () => clearInterval(t);
  }, []);

  return (
    <section ref={ref} className="relative h-screen min-h-[720px] overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0">
        <AnimatePresence mode="sync">
          <motion.div key={i} className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.12 }} animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }} transition={{ duration: 1.8, ease: "easeOut" }}>
            <Image src={heroSlides[i].src} alt="Jass Grand" fill priority className="object-cover" />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/20" />
      </motion.div>

      <motion.div style={{ y: textY }}
        className="relative z-10 flex h-full flex-col justify-center px-6 md:px-[190px]">
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2, duration: 1 }}
          className="label mb-8 !tracking-[0.5em]">Welcome to Jass Grand</motion.p>

        <h1 className="display text-[clamp(3rem,9vw,7.5rem)]">
          <span className="block overflow-hidden"><motion.span custom={0} variants={line} initial="hidden" animate="show" className="block">Experience</motion.span></span>
          <span className="block overflow-hidden text-gold"><motion.span custom={1} variants={line} initial="hidden" animate="show" className="block">Timeless Luxury</motion.span></span>
        </h1>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2, duration: 0.8 }} className="mt-14">
          <GoldButton href="#about">Discover More</GoldButton>
        </motion.div>
      </motion.div>

      {/* Bottom bar */}
      <div className="absolute inset-x-0 bottom-10 z-10 flex items-center justify-between px-6 md:px-[190px] text-[11px] uppercase tracking-[0.3em]">
        <span className="hidden md:block text-gold">Exceptional Hospitality</span>
        <motion.a href="#about" animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
          <ArrowDown size={18} className="text-gold" />
        </motion.a>
        <span className="text-gold">
          {String(i + 1).padStart(2, "0")} — {String(heroSlides.length).padStart(2, "0")}
        </span>
      </div>
    </section>
  );
}
```

---

## 9. Step 6: About section (image reveal + text stagger)

**`src/components/sections/About.tsx`**

```tsx
"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import Reveal from "@/components/ui/Reveal";

export default function About() {
  return (
    <section id="about" className="bg-ink px-6 py-28 md:px-[150px] md:py-40">
      <div className="mx-auto grid max-w-[1500px] items-center gap-16 md:grid-cols-2 md:gap-24">

        {/* Image with clip-path reveal */}
        <motion.div
          initial={{ clipPath: "inset(0 0 100% 0)" }} whileInView={{ clipPath: "inset(0 0 0% 0)" }}
          viewport={{ once: true, margin: "-100px" }} transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="relative aspect-[3/3.4] overflow-hidden"
        >
          <motion.div initial={{ scale: 1.3 }} whileInView={{ scale: 1 }} viewport={{ once: true }}
            transition={{ duration: 1.8, ease: "easeOut" }} className="absolute inset-0">
            <Image src="/images/lounge.jpg" alt="Jass Grand lounge" fill className="object-cover" />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
          <div className="absolute bottom-8 left-8 border-l border-gold pl-5">
            <p className="label !text-[10px]">Jass Grand</p>
            <p className="mt-1 font-serif text-3xl">Experience Elegance</p>
          </div>
        </motion.div>

        {/* Text */}
        <div>
          <Reveal><p className="label !tracking-[0.5em]">Discover Jass Grand</p></Reveal>
          <motion.div initial={{ width: 0 }} whileInView={{ width: 80 }} viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }} className="my-8 h-px bg-gold" />
          <Reveal delay={0.1}>
            <h2 className="display text-[clamp(2.5rem,5vw,4.5rem)]">
              A place where elegance meets <em className="text-gold">experience.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-10 max-w-xl text-[15px] leading-[2.2] text-muted">
              Welcome to Jass Grand, where thoughtful hospitality meets timeless elegance.
              Every moment is an opportunity to experience comfort, warmth and an inviting atmosphere.
            </p>
            <p className="mt-6 max-w-xl text-[15px] leading-[2.2] text-muted">
              Whether you are visiting for a special occasion or simply seeking a memorable
              experience, Jass Grand welcomes you with a commitment to making every visit meaningful.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-12 flex items-center justify-between border-t border-gold/40 pt-6 text-[11px] uppercase tracking-[0.3em]">
              <span className="text-gold">Jass Grand</span>
              <span className="hidden text-muted/70 md:block tracking-[0.25em]">Hospitality · Elegance · Experience</span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
```

---

## 10. Step 7: Amenities (staggered grid)

**`src/components/sections/Amenities.tsx`**

```tsx
"use client";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { amenities } from "@/lib/data";
import { stagger, fadeUp } from "@/lib/motion";
import Reveal from "@/components/ui/Reveal";

export default function Amenities() {
  return (
    <section className="bg-ink-2 px-6 py-28 md:px-[150px] md:py-40">
      <div className="mx-auto max-w-[1500px]">
        <Reveal>
          <p className="label !tracking-[0.5em]">Amenities</p>
          <h2 className="display mt-6 text-[clamp(2.5rem,5vw,4.5rem)]">
            Comfort in <em className="text-gold">every detail.</em>
          </h2>
        </Reveal>

        <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }}
          className="mt-20 grid gap-px border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {amenities.map((a) => {
            const Icon = (Icons as any)[a.icon] ?? Icons.Star;
            return (
              <motion.div key={a.title} variants={fadeUp}
                whileHover={{ backgroundColor: "#16140f" }}
                className="group bg-ink-2 p-10 md:p-14 transition-colors">
                <div className="flex h-14 w-14 items-center justify-center border border-gold/50 text-gold transition-all duration-500 group-hover:bg-gold group-hover:text-ink">
                  <Icon size={22} strokeWidth={1.3} />
                </div>
                <h3 className="mt-8 font-serif text-2xl uppercase tracking-wide">{a.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted">{a.text}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
```

---

## 11. Step 8: Gallery carousel (center big + side dimmed)

**`src/components/sections/GalleryCarousel.tsx`**

```tsx
"use client";
import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { gallery } from "@/lib/data";

export default function GalleryCarousel() {
  const [i, setI] = useState(0);
  const n = gallery.length;
  const at = (k: number) => gallery[(i + k + n) % n];
  const go = (d: number) => setI((p) => (p + d + n) % n);

  const slots = [
    { k: -1, w: "hidden md:block w-[24%]", h: "h-[300px] md:h-[420px]", dim: true },
    { k: 0,  w: "w-full md:w-[42%]", h: "h-[420px] md:h-[560px]", dim: false },
    { k: 1,  w: "hidden md:block w-[24%]", h: "h-[300px] md:h-[420px]", dim: true },
  ];

  return (
    <section className="overflow-hidden bg-[#0e0e0e] py-28">
      <div className="mb-16 text-center">
        <p className="label !tracking-[0.5em]">Gallery</p>
        <h2 className="display mt-6 text-[clamp(2rem,4vw,3.5rem)]">Every moment, <em className="text-gold">grand & memorable.</em></h2>
      </div>

      <div className="flex items-center justify-center gap-6 px-4">
        {slots.map(({ k, w, h, dim }) => {
          const img = at(k);
          return (
            <motion.div key={`${i}-${k}`} layout
              initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => k !== 0 && go(k)}
              className={`relative overflow-hidden ${w} ${h} ${dim ? "cursor-pointer opacity-50 hover:opacity-80" : "border border-gold/60 shadow-[0_30px_80px_rgba(0,0,0,0.6)]"} transition-opacity`}>
              <Image src={img.src} alt={img.alt} fill className="object-cover" />
              {!dim && (
                <>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6">
                    <p className="label !text-[10px]">Jass Grand</p>
                    <Link href="/gallery" className="mt-2 block text-[11px] uppercase tracking-[0.25em]">
                      Explore the details ↗
                    </Link>
                  </div>
                </>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Controls */}
      <div className="mt-14 flex items-center justify-center gap-6">
        <button onClick={() => go(-1)} aria-label="Previous"
          className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/50 text-gold transition hover:bg-gold hover:text-ink">
          <ChevronLeft size={20} />
        </button>
        <div className="flex items-center gap-4 text-[11px] tracking-[0.3em] text-gold">
          <span>{String(i + 1).padStart(2, "0")}</span>
          <span className="relative h-px w-24 bg-white/20">
            <motion.span className="absolute inset-y-0 left-0 bg-gold"
              animate={{ width: `${((i + 1) / n) * 100}%` }} transition={{ duration: 0.6 }} />
          </span>
          <span>{String(n).padStart(2, "0")}</span>
        </div>
        <button onClick={() => go(1)} aria-label="Next"
          className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/50 text-gold transition hover:bg-gold hover:text-ink">
          <ChevronRight size={20} />
        </button>
      </div>
    </section>
  );
}
```

---

## 12. Step 9: Location card (map + gold CTA)

**`src/components/sections/LocationCard.tsx`**

```tsx
"use client";
import { MapPin, Navigation, ArrowUpRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { location } from "@/lib/data";

export default function LocationCard() {
  return (
    <section className="bg-ink px-6 py-28 md:px-[130px] md:py-40">
      <div className="mx-auto max-w-[1500px]">
        <Reveal>
          <h2 className="display text-[clamp(2.5rem,6vw,5.5rem)]">
            Your journey to <span className="text-gold">elegance.</span>
          </h2>
          <p className="mt-8 max-w-xl leading-8 text-muted">
            Every memorable experience begins with a destination. We look forward to welcoming you to Jass Grand.
          </p>
        </Reveal>

        <Reveal delay={0.15} className="mt-20 grid border border-white/10 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="flex flex-col justify-center p-10 md:p-[60px]">
            <div className="flex h-[68px] w-[68px] items-center justify-center border border-gold/60 text-gold">
              <MapPin strokeWidth={1.2} />
            </div>
            <p className="label mt-14">Our Location</p>
            <h3 className="display mt-4 !text-3xl md:!text-4xl">{location.name}</h3>
            <p className="mt-5 text-muted">{location.city}</p>
            <div className="my-10 h-px bg-white/10" />
            <p className="flex items-center gap-3 text-gold-soft">
              <MapPin size={16} /> Find us in Bareilly and plan your visit with ease.
            </p>
            <a href={location.directions} target="_blank" rel="noreferrer"
              className="mt-10 inline-flex w-fit items-center gap-4 bg-gold px-8 py-5 text-[11px] uppercase tracking-[0.3em] text-ink transition hover:bg-gold-soft">
              <Navigation size={16} /> Get Directions <ArrowUpRight size={14} />
            </a>
          </div>

          <div className="relative min-h-[420px]">
            <iframe src={location.mapEmbed} loading="lazy" className="absolute inset-0 h-full w-full border-0"
              referrerPolicy="no-referrer-when-downgrade" title="Jass Grand map" />
            <div className="absolute bottom-6 left-6 flex items-center gap-3 bg-ink px-5 py-4 text-[10px] uppercase tracking-[0.25em] text-gold">
              <MapPin size={14} /> Hotel The Jass Grand · Bareilly
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
```

---

## 13. Step 10: Footer

**`src/components/layout/Footer.tsx`**

```tsx
import Link from "next/link";
import { nav } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink px-6 py-16 md:px-[150px]">
      <div className="mx-auto flex max-w-[1500px] flex-col items-start justify-between gap-10 md:flex-row md:items-center">
        <div>
          <p className="font-serif text-5xl text-gold">JG</p>
          <p className="mt-3 text-xs uppercase tracking-[0.3em] text-muted">Hotel The Jass Grand · Bareilly</p>
        </div>
        <nav className="flex flex-wrap gap-8">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="text-[11px] uppercase tracking-[0.3em] hover:text-gold transition-colors">{n.label}</Link>
          ))}
        </nav>
      </div>
      <p className="mx-auto mt-12 max-w-[1500px] border-t border-white/10 pt-6 text-[11px] tracking-widest text-muted/60">
        © {new Date().getFullYear()} Hotel The Jass Grand. All rights reserved.
      </p>
    </footer>
  );
}
```

---

## 14. Step 11: Pages banao

**`src/app/page.tsx`** (Home)

```tsx
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Amenities from "@/components/sections/Amenities";
import GalleryCarousel from "@/components/sections/GalleryCarousel";
import LocationCard from "@/components/sections/LocationCard";

export default function Home() {
  return (<><Hero /><About /><Amenities /><GalleryCarousel /><LocationCard /></>);
}
```

**Inner pages** (har page ke upar ek chhota hero banner + section reuse):

```tsx
// src/components/ui/PageHeader.tsx
"use client";
import { motion } from "framer-motion";
export default function PageHeader({ label, title }: { label: string; title: string }) {
  return (
    <section className="relative flex h-[55vh] min-h-[380px] items-end bg-ink-2 px-6 pb-16 md:px-[150px]">
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-ink" />
      <div className="relative">
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="label !tracking-[0.5em]">{label}</motion.p>
        <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="display mt-5 text-[clamp(3rem,8vw,6.5rem)]">{title}</motion.h1>
      </div>
    </section>
  );
}
```

```tsx
// src/app/about/page.tsx
import PageHeader from "@/components/ui/PageHeader";
import About from "@/components/sections/About";
export default function Page() { return (<><PageHeader label="Our Story" title="About" /><About /></>); }

// src/app/amenities/page.tsx
import PageHeader from "@/components/ui/PageHeader";
import Amenities from "@/components/sections/Amenities";
export default function Page() { return (<><PageHeader label="Services" title="Amenities" /><Amenities /></>); }

// src/app/gallery/page.tsx  (masonry grid + lightbox, Step 12 dekho)
// src/app/location/page.tsx
import PageHeader from "@/components/ui/PageHeader";
import LocationCard from "@/components/sections/LocationCard";
export default function Page() { return (<><PageHeader label="Find Us" title="Location" /><LocationCard /></>); }
```

**Contact page** `src/app/contact/page.tsx`:

```tsx
"use client";
import PageHeader from "@/components/ui/PageHeader";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { Phone, Mail, MapPin } from "lucide-react";
import Reveal from "@/components/ui/Reveal";

export default function Contact() {
  return (
    <>
      <PageHeader label="Get in touch" title="Contact" />
      <section className="grid gap-16 bg-ink px-6 py-24 md:grid-cols-2 md:px-[150px]">
        <Reveal>
          <h2 className="display text-4xl">Let&apos;s plan your <em className="text-gold">stay.</em></h2>
          <ul className="mt-12 space-y-6 text-muted">
            <li className="flex gap-4"><Phone className="text-gold" size={18} /> +91 XXXXX XXXXX</li>
            <li className="flex gap-4"><Mail className="text-gold" size={18} /> info@jassgrand.com</li>
            <li className="flex gap-4"><MapPin className="text-gold" size={18} /> Bareilly, Uttar Pradesh</li>
          </ul>
        </Reveal>

        <Reveal delay={0.15}>
          <form onSubmit={(e) => { e.preventDefault(); toast.success("Message sent. We'll contact you soon."); }}
            className="space-y-6">
            <Input required placeholder="Your name" className="h-14 rounded-none border-white/15 bg-transparent focus-visible:border-gold focus-visible:ring-0" />
            <Input required type="email" placeholder="Email" className="h-14 rounded-none border-white/15 bg-transparent focus-visible:border-gold focus-visible:ring-0" />
            <Textarea required rows={5} placeholder="Message" className="rounded-none border-white/15 bg-transparent focus-visible:border-gold focus-visible:ring-0" />
            <button className="bg-gold px-10 py-5 text-[11px] uppercase tracking-[0.3em] text-ink transition hover:bg-gold-soft">Send Message</button>
          </form>
        </Reveal>
      </section>
    </>
  );
}
```

---

## 15. Step 12: Gallery page (masonry + lightbox)

```tsx
// src/app/gallery/page.tsx
"use client";
import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import { gallery } from "@/lib/data";

export default function GalleryPage() {
  const [active, setActive] = useState<number | null>(null);
  return (
    <>
      <PageHeader label="Visual Journey" title="Gallery" />
      <section className="columns-1 gap-4 bg-ink px-6 py-20 sm:columns-2 md:px-[100px] lg:columns-3">
        {gallery.map((g, idx) => (
          <motion.button key={g.src} onClick={() => setActive(idx)}
            initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.8, delay: (idx % 3) * 0.1 }}
            className="group relative mb-4 block w-full overflow-hidden">
            <Image src={g.src} alt={g.alt} width={800} height={idx % 2 ? 1000 : 700}
              className="w-full object-cover transition-transform duration-[1200ms] group-hover:scale-110" />
            <div className="absolute inset-0 border border-transparent transition group-hover:border-gold/70" />
          </motion.button>
        ))}
      </section>

      <AnimatePresence>
        {active !== null && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-6">
            <button className="absolute right-8 top-8 text-gold"><X size={28} /></button>
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }}
              className="relative h-[80vh] w-full max-w-5xl">
              <Image src={gallery[active].src} alt={gallery[active].alt} fill className="object-contain" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
```

---

## 16. Images: kahan se aur kaise

**Best option: hotel ki apni real photos.** Reference site par jo photos hain (corridor, lounge with Buddha mural, entrance, room), ye hotel ki apni hain. Unhe use karne ke liye hotel owner se permission/original files lo. Ye sabse authentic rahenge.

**Placeholder / extra images (free, commercial use):**
- Unsplash: https://unsplash.com
- Pexels: https://pexels.com

Search keywords:
- `luxury hotel corridor wood panel`
- `hotel lobby gold chandelier`
- `boutique hotel bedroom warm light`
- `luxury hotel entrance night`
- `hotel reception desk interior`
- `fine dining restaurant dark interior`

**Tips:**
1. Images ko `public/images/` mein rakho, naam simple rakho (`lounge.jpg`)
2. Hero ke liye 2400px width, baaki ke liye 1600px
3. `next/image` automatic WebP/AVIF aur lazy-load karta hai
4. Remote images use karo to `next.config.ts` mein allow karo:

```ts
images: { remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }] }
```

---

## 17. Motion cheat-sheet (reference jaisi feel ke liye)

| Effect | Kahan | Kaise |
|---|---|---|
| Text line mask reveal | Hero heading | `overflow-hidden` wrapper + `y: "110%" → 0` |
| Parallax | Hero image/text | `useScroll` + `useTransform` |
| Clip-path image reveal | About image | `clipPath: inset(0 0 100% 0) → inset(0)` |
| Ken Burns zoom | Hero slides | `scale: 1.12 → 1` |
| Fade-up on scroll | Sab sections | `Reveal` component |
| Stagger grid | Amenities | `staggerChildren: 0.12` |
| Underline hover | Nav links | `w-0 → w-full` span |
| Fill hover | Buttons, icon boxes | `hover:bg-gold hover:text-ink` |
| Smooth scroll | Poori site | Lenis |
| Page transition | Har route | `template.tsx` |
| Bounce arrow | Hero scroll hint | `y: [0, 8, 0]` repeat |

**Easing hamesha:** `[0.22, 1, 0.36, 1]` (smooth luxury feel)
**Durations:** 0.8s - 1.4s (slow = premium)

Accessibility ke liye `prefers-reduced-motion` support add karo:

```tsx
import { MotionConfig } from "framer-motion";
// layout.tsx mein body ke andar wrap karo:
<MotionConfig reducedMotion="user">{/* ... */}</MotionConfig>
```

---

## 18. Run, test aur deploy

```bash
npm run dev          # http://localhost:3000
npm run build        # production build check
```

Deploy:
```bash
npm i -g vercel
vercel
```
Ya GitHub par push karke Vercel dashboard se import karo.

### Final checklist
- [ ] Fonts load ho rahe hain (Cormorant + Montserrat)
- [ ] Gold `#C9A961` consistent hai
- [ ] Sabhi images `public/images/` mein hain
- [ ] Google Maps embed URL asli daala
- [ ] Phone/email contact page par update kiye
- [ ] Mobile (375px) aur tablet par check kiya
- [ ] Lighthouse score 90+ (images optimize)
- [ ] `metadata` aur OG image set ki

---

## 19. Agle improvements (optional)

- Rooms page + booking enquiry form (WhatsApp link: `https://wa.me/91XXXXXXXXXX`)
- Testimonials slider
- Contact form ko Resend/Nodemailer se email se jodna
- Preloader animation (JG logo gold mein draw hota hua)
- Custom cursor (gold dot) desktop par
