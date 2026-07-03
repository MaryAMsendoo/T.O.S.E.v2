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
        icon: CalendarCheck,
        title: "End-to-End Project Management",
        desc: "Plan, schedule, assign tasks, and track every moving part of your event from a single intuitive dashboard.",
    },
    {
        icon: Wallet,
        title: "Instant Invoicing & Contracts",
        desc: "Generate professional invoices and legally binding contracts in seconds — no lawyers, no back-and-forth.",
    },

];

// Feature row 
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
            {/* Round purple icon circle */}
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

// Section
export default function FeaturesSection() {
    const headingRef = useRef(null);
    const headingView = useInView(headingRef, { once: true, margin: "-80px" });

    return (
        <section className="relative overflow-hidden bg-bg-dark py-24 lg:py-32">

            {/* Animated Background SVG Container */}
            <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden">
                <motion.div
                    className="absolute w-full h-full"
                    style={{
                        backgroundImage: `url('/vayro-shapeScatter-113.svg')`,
                        backgroundRepeat: "no-repeat",
                        backgroundPosition: "center",
                        backgroundSize: "cover",
                        opacity: 0.7,
                    }}
                    animate={{
                        scale: [1, 1.05, 1],
                        rotate: [0, 5, 0, -5, 0],
                    }}
                    transition={{
                        duration: 20,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                />
            </div>

            {/* Left purple radial glow — enhanced animation */}
            <motion.div
                aria-hidden
                className="pointer-events-none absolute left-[-100px] top-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full"
                style={{
                    background: "radial-gradient(circle, rgba(108,59,203,0.25) 0%, transparent 70%)",
                }}
                animate={{
                    opacity: [0.15, 0.3, 0.15],
                    scale: [1, 1.1, 1],
                }}
                transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
            />

            {/* Right subtle glow - added for balance */}
            <motion.div
                aria-hidden
                className="pointer-events-none absolute right-[-100px] top-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full"
                style={{
                    background: "radial-gradient(circle, rgba(79,140,247,0.1) 0%, transparent 70%)",
                }}
                animate={{
                    opacity: [0.05, 0.15, 0.05],
                    scale: [1, 1.15, 1],
                }}
                transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 2,
                }}
            />

            {/* ── Content grid ── */}
            <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">

                {/* ── LEFT — main image + 2 tasteful floating cards ── */}
                <div className="relative flex items-center justify-center h-auto lg:h-[580px]">

                    {/* Purple circle behind image — animated */}
                    <motion.div
                        aria-hidden
                        className="absolute w-[340px] h-[800px] rounded-t-full rotate-[20deg]"
                        style={{
                            background: "radial-gradient(circle, rgba(108,59,203,0.5) 0%, rgba(79,140,247, .5) 60%, transparent 100%)",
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
                        className="relative z-10 max-w-full w-[300px] lg:w-[700px] drop-shadow-[0_40px_80px_rgba(0,0,0,0.7)]"
                    >
                        <Image
                            src="/img1.png"
                            alt="T.O.S.E platform in use"
                            width={800}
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
                </div>

                {/* ── RIGHT — heading + features ── */}
                <div className="flex flex-col gap-10">

                    {/* Heading block */}
                    <div ref={headingRef} className="flex flex-col gap-5">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            animate={headingView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: 0.1 }}
                            className="text-3xl lg:text-4xl font-black text-text-white leading-[1.1]"
                            style={{ fontFamily: "var(--font-bebas), sans-serif", letterSpacing: "1px" }}
                        >
                            Manage Everything in
                            <span className="text-brand-gradient"> Your Hands</span>
                        </motion.h2>

                        <motion.p
                            initial={{ opacity: 0, y: 16 }}
                            animate={headingView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="text-sm lg:text-base text-text-secondary leading-relaxed max-w-lg"
                        >
                            T.O.S.E unifies booking, management, and payments in one trusted platform.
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