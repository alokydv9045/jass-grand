"use client";

import { useState, type FormEvent } from "react";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { toast } from "sonner";
import PageHeader from "@/components/ui/PageHeader";
import GoldButton from "@/components/ui/GoldButton";
import Reveal from "@/components/ui/Reveal";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { siteConfig } from "@/lib/data";

type InquiryType = "general" | "reservation" | "events" | "dining";

interface ApiResponse {
  success: boolean;
  message: string;
  data: {
    referenceId?: string;
    errors?: Record<string, string[]>;
  } | null;
}

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [inquiryType, setInquiryType] = useState<InquiryType>("reservation");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [referenceId, setReferenceId] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setReferenceId(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          inquiryType,
          message,
        }),
      });

      const payload = (await response.json()) as ApiResponse;
      if (!response.ok || !payload.success) {
        toast.error(payload.message || "Unable to send your message.");
        return;
      }

      toast.success(payload.message);
      setReferenceId(payload.data?.referenceId ?? null);
      setName("");
      setEmail("");
      setPhone("");
      setMessage("");
    } catch {
      toast.error("Network error while sending inquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <PageHeader
        label="Get in touch"
        title="Contact"
        subtitle="Our concierge desk is at your service for suite reservations, private events, and tailored stays."
      />

      <section className="bg-ink px-5 py-16 sm:px-10 sm:py-20 md:px-16 lg:px-24 lg:py-24 xl:px-[150px]">
        <div className="mx-auto grid max-w-[1500px] gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <h2 className="display text-3xl sm:text-4xl">
              Let&apos;s plan your <em className="text-gold">stay.</em>
            </h2>
            <p className="mt-6 max-w-md text-sm leading-8 text-muted">
              Reach out directly to our Bareilly concierge team or submit your
              inquiry for a prompt personal response.
            </p>

            <ul className="mt-12 space-y-6 text-sm text-muted">
              <li className="flex items-center gap-4">
                <Phone className="text-gold" size={18} aria-hidden="true" />
                <div className="flex flex-wrap gap-x-3 gap-y-1">
                  <a
                    href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
                    className="transition-colors hover:text-gold"
                  >
                    {siteConfig.phone}
                  </a>
                  <span className="text-white/25">/</span>
                  <a
                    href={`tel:${siteConfig.secondaryPhone.replace(/\s+/g, "")}`}
                    className="transition-colors hover:text-gold"
                  >
                    {siteConfig.secondaryPhone}
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-4">
                <Mail className="text-gold" size={18} aria-hidden="true" />
                <span>{siteConfig.email}</span>
              </li>
              <li className="flex items-center gap-4">
                <MapPin className="text-gold" size={18} aria-hidden="true" />
                <span>{siteConfig.address}</span>
              </li>
            </ul>

            <div className="mt-12">
              <GoldButton
                href={`https://wa.me/${siteConfig.whatsapp}`}
                external
                icon
              >
                <span className="inline-flex items-center gap-2">
                  <MessageCircle size={14} aria-hidden="true" />
                  WhatsApp Concierge
                </span>
              </GoldButton>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="inquiry-type"
                  className="mb-2 block text-[10px] uppercase tracking-[0.3em] text-gold"
                >
                  Inquiry Type
                </label>
                <select
                  id="inquiry-type"
                  value={inquiryType}
                  onChange={(e) => setInquiryType(e.target.value as InquiryType)}
                  className="flex h-14 w-full rounded-none border border-white/15 bg-ink px-4 text-sm text-cream focus-visible:border-gold focus-visible:outline-none"
                >
                  <option value="reservation">Suite Reservation</option>
                  <option value="events">Private Events &amp; Banquets</option>
                  <option value="dining">Curated Dining</option>
                  <option value="general">General Concierge</option>
                </select>
              </div>

              <Input
                required
                aria-label="Your name"
                placeholder="Your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />

              <div className="grid gap-6 sm:grid-cols-2">
                <Input
                  required
                  type="email"
                  aria-label="Email address"
                  placeholder="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <Input
                  type="tel"
                  aria-label="Phone number"
                  placeholder="Phone (optional)"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>

              <Textarea
                required
                rows={5}
                aria-label="Your message"
                placeholder="Share your preferred dates, suite preference, or special requests"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />

              <GoldButton
                type="submit"
                variant="solid"
                disabled={submitting}
                className="w-full sm:w-auto"
              >
                {submitting ? "Sending Inquiry..." : "Send Message"}
              </GoldButton>

              {referenceId && (
                <p
                  role="status"
                  className="border border-gold/40 bg-ink-2 px-4 py-3 text-xs tracking-wider text-gold-soft"
                >
                  Inquiry confirmed — Reference ID: {referenceId}
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </section>
    </>
  );
}
