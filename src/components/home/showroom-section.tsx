"use client";

import { Clock, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import { STORE_INFO } from "@/data/catalog";
import { ScrollReveal } from "@/components/ui/motion-primitives/scroll-reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ShimmerButton } from "@/components/ui/magicui/shimmer-button";

const FAQS = [
  {
    q: "How long does the expansion take?",
    a: "The sofa starts expanding the moment you cut the seal. It becomes fully lounge-ready within a few hours, and settles to its final plushness within about 24 hours as the foam fully draws air.",
  },
  {
    q: "Will compressing damage the sofa?",
    a: "No — the foam is engineered for compression. It's the same technology used by leading international furniture brands to ship sofas flat. Once expanded, you get the exact showroom comfort you tested in Store #7.",
  },
  {
    q: "What about warranty and returns?",
    a: "Talk to us on WhatsApp before ordering and we'll walk you through the options available on your chosen design. You can also test every sofa in person at Store #7 before you buy — that's the best warranty there is.",
  },
  {
    q: "How do deliveries work?",
    a: "Pick it up yourself at Store #7 (free), or choose doorstep delivery — Mombasa Island, North Coast, South Coast and countrywide courier. Because every sofa ships vacuum-sealed, delivery is cheaper and faster than conventional furniture.",
  },
  {
    q: "Can I see a sofa before buying?",
    a: "Absolutely — that's what the showroom is for. Come to Lumbumba Road, Likoni, Store Number 7, sit on every design, and watch the real-stock videos on this page first.",
  },
  {
    q: "How do I pay?",
    a: "Currently orders are confirmed over WhatsApp and paid on pickup or delivery (cash / M-Pesa). Online M-Pesa STK checkout is coming — the checkout flow on this site already generates your order reference.",
  },
];

/**
 * Showroom, location & trust section — directions for Store #7, FAQ accordion,
 * and WhatsApp contact.
 */
export function ShowroomSection() {
  return (
    <section
      id="showroom"
      className="relative scroll-mt-24 bg-canvas py-20 lg:py-28"
      aria-labelledby="showroom-heading"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          {/* location card */}
          <ScrollReveal>
            <div className="sticky top-28 overflow-hidden rounded-[2rem] panel">
              <div className="relative h-56 overflow-hidden sm:h-64">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/lifestyle-black-5seater.webp"
                  alt="Black plush modular sofa in a moody modern loft setting"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-[#1A1D24] via-transparent to-transparent"
                />
              </div>
              <div className="p-7 sm:p-8">
                <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.3em] text-brass">
                  Visit the showroom
                </p>
                <h2 id="showroom-heading" className="font-display text-3xl font-medium sm:text-4xl">
                  Store #7 · Lumbumba Road
                </h2>
                <p className="mt-3 text-[14.5px] leading-relaxed text-muted">
                  We&apos;re on {STORE_INFO.street}, {STORE_INFO.area}, {STORE_INFO.city}.
                  {" "}{STORE_INFO.mapHint}
                </p>

                <ul className="mt-6 space-y-3 text-[13.5px]">
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brass" aria-hidden />
                    <span className="text-alabaster">
                      {STORE_INFO.street}, {STORE_INFO.area}, {STORE_INFO.city}
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brass" aria-hidden />
                    <span className="text-alabaster">{STORE_INFO.whatsappDisplay} (WhatsApp)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brass" aria-hidden />
                    <span className="text-alabaster">
                      Open daily — call ahead to confirm hours
                    </span>
                  </li>
                </ul>

                <div className="mt-8 flex flex-wrap gap-3">
                  <ShimmerButton
                    onClick={() =>
                      window.open(
                        `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                          `${STORE_INFO.street}, ${STORE_INFO.area}, ${STORE_INFO.city}, Kenya`,
                        )}`,
                        "_blank",
                        "noopener",
                      )
                    }
                  >
                    <Navigation className="h-4 w-4" aria-hidden /> Get Directions
                  </ShimmerButton>
                  <a
                    href={`https://wa.me/${STORE_INFO.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-13 items-center gap-2 rounded-full border border-sage/50 bg-sage/10 px-8 text-[15px] font-semibold text-[#7cc4ab] transition-colors hover:bg-sage/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage/60"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden /> WhatsApp Us
                  </a>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* FAQ */}
          <div id="faq" className="scroll-mt-28">
            <ScrollReveal>
              <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.3em] text-brass">
                Good to know
              </p>
              <h2 className="font-display text-4xl font-medium leading-tight sm:text-5xl">
                Questions, <span className="italic text-brass">answered</span>
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={0.08}>
              <Accordion type="single" collapsible className="mt-8 space-y-3">
                {FAQS.map((faq, i) => (
                  <AccordionItem key={faq.q} value={`faq-${i}`}>
                    <AccordionTrigger>{faq.q}</AccordionTrigger>
                    <AccordionContent>{faq.a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
