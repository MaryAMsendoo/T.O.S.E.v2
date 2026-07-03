"use client";

import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote:
      "T.O.S.E completely changed how we organize events. From finding vendors to handling escrow payments, everything is now managed in one place.",
    name: "Sarah Johnson",
    role: "Event Planner",
    avatar: "https://i.pravatar.cc/150?img=32",
  },
  {
    quote:
      "The AI Chief of Staff helps me manage bookings, contracts, and client communication without juggling multiple apps. It's like having an extra team member.",
    name: "David Williams",
    role: "Professional DJ",
    avatar: "https://i.pravatar.cc/150?img=12",
  },
];

export default function Testimonialssection() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 6000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative overflow-hidden py-28">
      {/* Background */}
      <div
        className="absolute inset-0 bg-center bg-cover bg-no-repeat opacity-10"
        style={{
          backgroundImage: "url('/vayro-wave-2847.svg')",
        }}
      />

      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
        <div className="mx-auto mb-10 flex h-24 w-24 items-center justify-center rounded-full bg-white/5 backdrop-blur-lg">
          <Quote
            size={54}
            className="rotate-180 text-primary"
            strokeWidth={1.8}
          />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.6 }}
          >
            <p className="mx-auto max-w-4xl text-sm leading-relaxed text-text-white lg:text-lg">
              "{testimonials[current].quote}"
            </p>

            <div className="mt-12 flex items-center justify-center gap-5">
              <img
                src={testimonials[current].avatar}
                alt={testimonials[current].name}
                className="h-20 w-20 rounded-full border-2 border-primary object-cover"
              />

              <div className="text-left">
                <h4 className="text-sm font-semibold text-text-white">
                  {testimonials[current].name}
                </h4>

                <p className="text-text-secondary text-xs">
                  {testimonials[current].role}
                </p>
              </div>
            </div>

            <div className="mt-10 flex justify-center gap-3">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrent(index)}
                  className={`h-3 rounded-full transition-all duration-300 ${
                    current === index
                      ? "w-10 bg-primary"
                      : "w-3 bg-white/20"
                  }`}
                />
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}