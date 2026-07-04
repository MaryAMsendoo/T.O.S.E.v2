"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Music2,
  Building2,
  Mic2,
  Camera,
  Ticket,
  Radio,
  Headphones,
  Star,
} from "lucide-react";

// ─── Partner data ──────────────────────────────────────────────────────────
const PARTNERS = [
  { icon: Music2,     name: "SoundHouse",  sub: "TALENT AGENCY"      },
  { icon: Building2,  name: "VenueHub",    sub: "VENUE NETWORK"      },
  { icon: Mic2,       name: "StageAfrica", sub: "EVENT MANAGEMENT"   },
  { icon: Camera,     name: "FrameShots",  sub: "MEDIA PRODUCTION"   },
  { icon: Ticket,     name: "TicketFlow",  sub: "TICKETING PLATFORM" },
  { icon: Radio,      name: "WaveMedia",   sub: "BROADCAST PARTNER"  },
  { icon: Headphones, name: "BeatSync",    sub: "MUSIC LICENSING"    },
  { icon: Star,       name: "A-List Mgmt", sub: "ARTIST MANAGEMENT"  },
];

// How many logos visible at once per "page"
const PER_PAGE = 4;
// How long each page stays visible (ms)
const HOLD_DURATION = 3200;

// ─── Single logo card ──────────────────────────────────────────────────────
function LogoCard({ icon: Icon, name, sub }: typeof PARTNERS[0]) {
  return (
    <div className="flex items-center gap-3 px-8 shrink-0 opacity-50 hover:opacity-100 transition-opacity duration-300 cursor-default">
      <Icon size={28} strokeWidth={1.5} className="text-white shrink-0" />
      <div className="flex flex-col leading-tight">
        <span
          className="text-white font-black tracking-tight"
          style={{ fontFamily: "var(--font-bebas), sans-serif", letterSpacing: "1px", fontSize: "18px" }}
        >
          {name}
        </span>
        <span className="text-white/40 text-[9px] font-semibold tracking-[0.2em] uppercase">
          {sub}
        </span>
      </div>
    </div>
  );
}

// ─── Section ───────────────────────────────────────────────────────────────
export default function PartnersSection() {
  // Split partners into pages of PER_PAGE
  const pages: typeof PARTNERS[] = [];
  for (let i = 0; i < PARTNERS.length; i += PER_PAGE) {
    pages.push(PARTNERS.slice(i, i + PER_PAGE));
  }

  const [page, setPage] = useState(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    timerRef.current = setTimeout(() => {
      setPage((p) => (p + 1) % pages.length);
    }, HOLD_DURATION);
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [page, pages.length]);

  return (
    <section
      className="relative overflow-hidden py-14 mb-10"
      style={{ background: "#0a0a18" }}
    >
      {/* Top hairline */}
      <div
        aria-hidden
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(129,118,255,0.35) 40%, rgba(79,140,247,0.35) 60%, transparent 100%)",
        }}
      />
      {/* Bottom hairline */}
      <div
        aria-hidden
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(129,118,255,0.35) 40%, rgba(79,140,247,0.35) 60%, transparent 100%)",
        }}
      />

      {/* Left fade mask */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 w-24 z-10"
        style={{ background: "linear-gradient(to right, #0a0a18 0%, transparent 100%)" }}
      />
      {/* Right fade mask */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 w-24 z-10"
        style={{ background: "linear-gradient(to left, #0a0a18 0%, transparent 100%)" }}
      />

      {/* ── Slide-in logo track ── */}
      <div className="relative overflow-hidden h-14 flex items-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={page}
            className="flex items-center absolute inset-0"
            initial={{ x: "100%", opacity: 0 }}
            animate={{ x: "0%", opacity: 1 }}
            exit={{ x: "-100%", opacity: 0 }}
            transition={{
              x: { type: "tween", duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] },
              opacity: { duration: 0.4 },
            }}
          >
            {/* Centre the logos within the track */}
            <div className="flex items-center justify-center w-full">
              {pages[page].map((partner, i) => (
                <motion.div
                  key={partner.name}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                >
                  <LogoCard {...partner} />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ── Page dots indicator ── */}
      <div className="flex justify-center gap-2 mt-6">
        {pages.map((_, i) => (
          <button
            key={i}
            onClick={() => setPage(i)}
            aria-label={`Go to partner page ${i + 1}`}
            className="transition-all duration-300"
            style={{
              width: i === page ? "24px" : "6px",
              height: "6px",
              borderRadius: "999px",
              background: i === page
                ? "var(--color-primary)"
                : "rgba(255,255,255,0.2)",
            }}
          />
        ))}
      </div>
    </section>
  );
}