"use client";

import Image from "next/image";
import { motion, useInView } from "motion/react";
import { useRef } from "react";
import {
  ShieldCheck,
  Zap,
  Users,
  Brain,
  CalendarCheck,
  Wallet,
} from "lucide-react";
import { cn } from "@/lib/utils";

// ─── Features data ─────────────────────────────────────────────────────────
const FEATURES = [
  {
    icon: ShieldCheck,
    title: "Escrow-Protected Payments",
    desc: "Every transaction is held in a secure escrow vault and only released when both parties confirm delivery — zero fraud, zero stress.",
  },
  {
    icon: Brain,
    title: "AI Chief of Staff",
    desc: "Your personal digital manager plans events, negotiates deals, drafts contracts, and tracks payments — all on autopilot.",
  },
  {
    icon: Users,
    title: "Verified Talent & Vendors",
    desc: "Discover and book from a curated network of artists, DJs, decorators, caterers, and crew — all identity-verified.",
  },
  {
    icon: CalendarCheck,
    title: "End-to-End Project Management",
    desc: "Plan, schedule, assign tasks, and track every moving part of your event from a single intuitive dashboard.",
  },
  {
    icon: Wallet,
    title: "Instant Invoicing & Contracts",
    desc: "Generate professional invoices and legally binding contracts in seconds — no lawyers, no back-and-forth.",
  },
  {
    icon: Zap,
    title: "Real-Time Communication",
    desc: "Built-in messaging, notifications, and updates keep your entire team and vendors in sync, always.",
  },
];

// ─── Feature row ──────────────────────────────────────────────────────────
function FeatureRow({
  icon: Icon,
  title,
  desc,
  index,
}: {
  icon: React.ElementType;
  title: string;
  desc: string;
  index: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: 30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
      className="flex items-start gap-5 group"
    >
      {/* Round purple icon circle — iZPAY style */}
      <div
        className={cn(
          "shrink-0 w-16 h-16 rounded-full flex items-center justify-center",
          "transition-all duration-300 group-hover:scale-110",
          "group-hover:shadow-[0_0_28px_rgba(129,118,255,0.45)]"
        )}
        style={{
          background: "linear-gradient(135deg, var(--color-secondary) 0%, var(--color-primary) 100%)",
        }}
      >
        <Icon size={26} strokeWidth={1.6} className="text-white" />
      </div>

      <div className="flex flex-col gap-1.5 pt-1">
        <h3 className="font-black text-base text-primary">{title}</h3>
        <p className="text-sm text-text-secondary leading-relaxed">{desc}</p>
      </div>
    </motion.div>
  );
}

// ─── Section ──────────────────────────────────────────────────────────────
export default function FeaturesSection() {
  const headingRef  = useRef(null);
  const headingView = useInView(headingRef, { once: true, margin: "-80px" });

  return (
    <section className="relative overflow-hidden bg-bg-dark py-24 lg:py-32">

      {/* ── PolygonLuminary SVG — CSS spin for guaranteed rotation ── */}
      <div className="pointer-events-none select-none absolute inset-0 flex items-center justify-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/PolygonLuminary.svg"
          alt=""
          className="svg-spin-slow"
          style={{ width: "800px", height: "800px", minWidth: "800px", opacity: 0.07 }}
        />
      </div>

      {/* Counter-rotating smaller — top right */}
      <div className="pointer-events-none select-none absolute -top-24 -right-24">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/PolygonLuminary1.svg"
          alt=""
          className="svg-spin-reverse"
          style={{ width: "380px", height: "380px", opacity: 0.05 }}
        />
      </div>

      {/* Left purple radial glow — clean, no harsh edges */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-[-100px] top-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(108,59,203,0.25) 0%, transparent 70%)",
        }}
      />

      {/* ── Content grid ── */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">

        {/* ── LEFT — main image + 2 tasteful floating cards ── */}
        <div className="relative flex items-center justify-center h-[480px] lg:h-[580px]">

          {/* Purple circle behind image — same as iZPAY */}
          <div
            aria-hidden
            className="absolute w-[340px] h-[340px] rounded-full"
            style={{
              background: "radial-gradient(circle, rgba(108,59,203,0.5) 0%, rgba(79,140,247,0.15) 60%, transparent 100%)",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
            }}
          />

          {/* Main image */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative z-10 w-[260px] lg:w-[300px] drop-shadow-[0_40px_80px_rgba(0,0,0,0.7)]"
          >
            <Image
              src="/img4.png"
              alt="T.O.S.E platform in use"
              width={300}
              height={500}
              className="w-full object-contain"
            />
          </motion.div>

          {/* f3 — Project Management — top left only */}
          <motion.div
            initial={{ opacity: 0, x: -24, y: -16 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.3 }}
            className="absolute top-[5%] left-[-2%] z-20 w-[160px] lg:w-[190px] animate-float"
          >
            <Image
              src="/f3.png"
              alt=""
              width={190}
              height={128}
              className="w-full object-contain drop-shadow-[0_12px_30px_rgba(0,0,0,0.6)] rounded-2xl"
            />
          </motion.div>

          {/* f9 — Booking Marketplace — bottom right only */}
          <motion.div
            initial={{ opacity: 0, x: 24, y: 16 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.45 }}
            className="absolute bottom-[8%] right-[-2%] z-20 w-[150px] lg:w-[178px] animate-float-slow"
          >
            <Image
              src="/f9.jpg"
              alt=""
              width={178}
              height={118}
              className="w-full object-contain drop-shadow-[0_12px_30px_rgba(0,0,0,0.6)] rounded-2xl"
            />
          </motion.div>
        </div>

        {/* ── RIGHT — heading + features ── */}
        <div className="flex flex-col gap-10">

          {/* Heading block */}
          <div ref={headingRef} className="flex flex-col gap-5">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={headingView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="inline-flex self-start items-center gap-2 px-4 py-1.5 rounded-full border border-primary/40 bg-primary/10"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              <span className="text-xs font-semibold text-primary tracking-widest uppercase">
                Why T.O.S.E
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={headingView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl lg:text-5xl font-black text-text-white leading-[1.1]"
              style={{ fontFamily: "var(--font-bebas), sans-serif", letterSpacing: "1px" }}
            >
              Manage Everything in <br />
              <span className="text-brand-gradient">Your Hands</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={headingView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-sm lg:text-base text-text-secondary leading-relaxed max-w-lg"
            >
              T.O.S.E brings every tool an entertainment professional needs into
              one trusted platform — from the first booking to the final
              payment, nothing falls through the cracks.
            </motion.p>
          </div>

          {/* Feature rows */}
          <div className="flex flex-col gap-8">
            {FEATURES.map((feature, i) => (
              <FeatureRow key={feature.title} {...feature} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}