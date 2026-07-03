"use client";

import { motion } from "motion/react";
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
// Swap icon + name + subtitle with real logos once available
const PARTNERS = [
  { icon: Music2,      name: "SoundHouse",   sub: "TALENT AGENCY"     },
  { icon: Building2,   name: "VenueHub",     sub: "VENUE NETWORK"     },
  { icon: Mic2,        name: "StageAfrica",  sub: "EVENT MANAGEMENT"  },
  { icon: Camera,      name: "FrameShots",   sub: "MEDIA PRODUCTION"  },
  { icon: Ticket,      name: "TicketFlow",   sub: "TICKETING PLATFORM" },
  { icon: Radio,       name: "WaveMedia",    sub: "BROADCAST PARTNER" },
  { icon: Headphones,  name: "BeatSync",     sub: "MUSIC LICENSING"   },
  { icon: Star,        name: "A-List Mgmt",  sub: "ARTIST MANAGEMENT" },
];

// Duplicate for seamless infinite scroll
const TRACK = [...PARTNERS, ...PARTNERS];

// ─── Single logo card ──────────────────────────────────────────────────────
function LogoCard({ icon: Icon, name, sub }: typeof PARTNERS[0]) {
  return (
    <div className="flex items-center gap-3 px-10 shrink-0 opacity-45 hover:opacity-100 transition-opacity duration-300 cursor-default">
      <Icon size={28} strokeWidth={1.5} className="text-white shrink-0" />
      <div className="flex flex-col leading-tight">
        <span
          className="text-white font-black text-base tracking-tight"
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

// section component
export default function PartnersSection() {
  return (
    <section
      className="relative overflow-hidden mb-20 py-14"
      style={{ background: "#0a0a18" }}
    >
      {/* Top & bottom hairline borders with purple glow */}
      <div
        aria-hidden
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(129,118,255,0.35) 40%, rgba(79,140,247,0.35) 60%, transparent 100%)",
        }}
      />
      <div
        aria-hidden
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(129,118,255,0.35) 40%, rgba(79,140,247,0.35) 60%, transparent 100%)",
        }}
      />

      {/* Left & right fade masks so logos dissolve at edges */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 w-32 z-10"
        style={{
          background: "linear-gradient(to right, #0a0a18 0%, transparent 100%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 w-32 z-10"
        style={{
          background: "linear-gradient(to left, #0a0a18 0%, transparent 100%)",
        }}
      />

      {/* ── Marquee track ── */}
      <div className="flex overflow-hidden">
        <motion.div
          className="flex items-center"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            duration: 28,
            ease: "linear",
            repeat: Infinity,
          }}
        >
          {TRACK.map((partner, i) => (
            <LogoCard key={`${partner.name}-${i}`} {...partner} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}