"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden flex items-center bg-[#07070d]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_60%_at_18%_55%,rgba(108,99,255,.34)_0%,transparent_70%)]" />

      <div className="grid lg:grid-cols-2 gap-8 w-full max-w-full mx-auto px-8 lg:px-16 py-10 relative z-10">

        {/* ── LEFT COLUMN — mobile responsive fixes only ── */}
        <div className="flex flex-col gap-5 lg:gap-7 text-center lg:text-left items-center lg:items-start pt-16 lg:pt-0">

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold leading-tight tracking-wider uppercase"
          >
            <span className="text-primary">SMARTEST</span>{" "}
            <span className="text-white">WAY TO</span>
            <br />
            <span className="text-white">RUN YOUR</span>
            <br />
            <span className="text-white">ENTERTAINMENT</span>
            <br />
            <span className="text-white">BUSINESS</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-sm lg:text-base max-w-sm lg:max-w-md leading-relaxed text-white/55"
          >
            Book talent, secure payments, and manage contracts in one platform, while your AI Chief of Staff handles the rest for entertainment professionals.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="flex flex-col sm:flex-row items-center gap-4 mt-4 w-full sm:w-auto"
          >
            {/* Primary CTA */}
            <button
              className={cn(
                "group inline-flex items-center justify-center gap-2",
                "w-full sm:w-auto px-8 py-3.5 rounded-full",
                "font-bold text-sm tracking-wide text-white",
                "transition-all duration-300 hover:scale-105",
                "hover:shadow-[0_0_40px_rgba(129,118,255,0.55)]",
                "bg-brand-gradient"
              )}
            >
              Get Started
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </button>

            {/* Ghost CTA */}
            <button
              className={cn(
                "group inline-flex items-center justify-center gap-2",
                "w-full sm:w-auto px-8 py-3.5 rounded-full",
                "font-bold text-sm tracking-wide text-primary",
                "transition-all duration-300 hover:scale-105",
                "hover:shadow-[0_0_40px_rgba(129,118,255,0.55)]",
                "border border-primary",
              )}
            >
              Contact Us
            </button>
          </motion.div>
        </div>

        {/* ── RIGHT COLUMN — untouched ── */}
        <div className="flex-1 relative flex items-center justify-center min-h-150">
          {/* LARGE slanty pill — sits behind the phone, tilted ~18deg */}
          <motion.div
            aria-hidden
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, ease: "easeOut" }}
            className="pointer-events-none relative rotate-[-200deg] w-112.5 md:h-200 h-150 rounded-b-full bg-linear-to-t from-[#6c63ff] via-[#121221] to-[#07070d] opacity-75"
          >
            <Image
              src="/img5.png"
              alt="T.O.S.E app on mobile"
              width={1000}
              height={1000}
              className="absolute md:top-1/3 top-1/4 max-w-225 w-112.5 lg:w-137.5 object-cover rotate-200"
              priority
            />
          </motion.div>

          {/* SMALL slanty pill — bottom-right, partially clipped, same tilt */}
          <motion.div
            aria-hidden
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.0, delay: 0.15, ease: "easeOut" }}
            className="absolute right-[-3%] pointer-events-none absolut rotate-[-200deg] w-7.5 h-62.5 rounded-b-full bg-linear-to-t from-[#6c63ff] via-[#121221] to-[#0a0914] opacity-75"
          />

          {/* bottom-left of phone, partially peeking */}
          <motion.div
            initial={{ opacity: 0, x: -20, y: 20 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.7, delay: 0.85 }}
            className="absolute z-20 animate-float bottom-[50%] left-[30%]"
          >
            <Image
              src="/f8.png"
              alt=""
              width={160}
              height={110}
              className="w-45 lg:w-70 object-contain drop-shadow-[0_12px_32px_rgba(0,0,0,0.6)] rounded-2xl"
            />
          </motion.div>
        </div>

      </div>
    </section>
  );
}