"use client";

import Image from "next/image";
import { motion, useInView } from "motion/react";
import { useRef } from "react";
import {
    CreditCard,
    Wallet,
    Landmark,
    ShieldCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";

// ─── Payment method data with logo images ─────────────────────────────────
const PAYMENT_METHODS = [
    {
        name: "Mastercard",
        logo: "/mastercard-symbol-square-black.png",
        color: "from-[#eb001b]/20 to-[#f79e1b]/10",
    },
    {
        name: "Visa",
        logo: "/visa.png",
        color: "from-primary/15 to-secondary/10",
    },
    {
        name: "PayPal",
        logo: "/paypal.png",
        color: "from-[#003087]/20 to-[#009cde]/10",
    },
    {
        name: "Stripe",
        logo: "/stripe.png",
        color: "from-[#635bff]/20 to-primary/10",
    },
];

// Floating icon bubble 
function IconBubble({
    icon: Icon,
    size = "h-24 w-24",
    iconSize = "h-10 w-10",
    className,
    animY = [-12, 0],
    duration = 4,
}: {
    icon: React.ElementType;
    size?: string;
    iconSize?: string;
    className?: string;
    animY?: number[];
    duration?: number;
}) {
    return (
        <motion.div
            animate={{ y: animY }}
            transition={{ duration, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
            className={cn("absolute z-20", className)}
        >
            <div
                className={cn(
                    "flex items-center justify-center rounded-full",
                    "shadow-[0_0_60px_rgba(108,59,203,0.45)]",
                    size
                )}
                style={{
                    background: "linear-gradient(135deg, var(--color-primary), var(--color-secondary))",
                }}
            >
                <Icon className={cn("text-white", iconSize)} />
            </div>
        </motion.div>
    );
}

// Section
export default function PaymentSection() {
    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

    return (
        <section
            ref={sectionRef}
            className="relative shadow-xl overflow-hidden py-24 lg:py-32 bg-bg-dark"
        >

            <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden">
                <motion.div
                    className="absolute w-full h-full"
                    style={{
                        backgroundImage: `url('/images3.png')`,
                        backgroundRepeat: "no-repeat",
                        backgroundPosition: "center",
                        backgroundSize: "cover",
                        opacity: 0.2,
                    }}
                />
            </div>

            {/* Left radial glow */}
            <div
                aria-hidden
                className="pointer-events-none absolute rounded-full"
                style={{
                    width: "600px",
                    height: "600px",
                    left: "-150px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    background: "radial-gradient(circle, rgba(108,59,203,0.18) 0%, transparent 70%)",
                }}
            />

            {/* ── Content ── */}
            <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
                <div className="grid lg:grid-cols-2 gap-20 items-center">

                    {/* ── LEFT — copy ── */}
                    <div className="flex flex-col items-start">

                        {/* Eyebrow */}
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.5 }}
                            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/40 bg-primary/10 mb-6"
                        >
                            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                            <span className="text-xs font-semibold text-primary tracking-widest uppercase">
                                Financial Infrastructure
                            </span>
                        </motion.div>

                        <motion.h2
                            initial={{ opacity: 0, y: 25 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6 }}
                            className="text-4xl lg:text-5xl font-black leading-tight text-text-white"
                            style={{ fontFamily: "var(--font-bebas), sans-serif", letterSpacing: "1px" }}
                        >
                            Secure Payments
                            <br />
                            <span className="text-brand-gradient">
                                Built Into Every Workflow
                            </span>
                        </motion.h2>

                        <motion.p
                            initial={{ opacity: 0, y: 25 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: 0.15 }}
                            className="mt-6 max-w-md text-sm leading-7 text-text-secondary"
                        >
                            Protect every transaction with milestone escrow, secure
                            settlements, payment tracking, and dispute resolution — all
                            integrated into your entertainment workflow.
                        </motion.p>

                        {/* Payment method cards */}
                        <h4 className="mt-10 text-sm font-bold text-text-white uppercase tracking-widest">
                            Supported Payments
                        </h4>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: 0.3 }}
                            className="mt-5 flex flex-wrap gap-4"
                        >
                            {PAYMENT_METHODS.map((method, i) => (
                                <motion.div
                                    key={method.name}
                                    initial={{ opacity: 0, y: 16 }}
                                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                                    transition={{ delay: 0.35 + i * 0.08 }}
                                    className={cn(
                                        "flex items-center gap-3 px-5 py-4 rounded-2xl",
                                        "border border-primary/20 bg-gradient-to-br",
                                        method.color,
                                        "shadow-[0_12px_35px_rgba(108,59,203,0.15)]",
                                        "transition-all duration-300 hover:-translate-y-2 hover:border-primary/50",
                                        "hover:shadow-[0_20px_40px_rgba(108,59,203,0.25)]",
                                        "cursor-pointer"
                                    )}
                                >
                                    {/* Logo image */}
                                    <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/10 p-1.5 shrink-0">
                                        <Image
                                            src={method.logo}
                                            alt={method.name}
                                            width={36}
                                            height={36}
                                            className="w-full h-full object-contain"
                                        />
                                    </div>
                                    <span className="text-sm font-bold text-text-white">{method.name}</span>
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>

                    {/* ── RIGHT — slanty image + floating icons ── */}
                    <div className="relative flex justify-center lg:justify-end">
                        <motion.div
                            initial={{ opacity: 0, x: 40 }}
                            animate={isInView ? { opacity: 1, x: 0 } : {}}
                            transition={{ duration: 0.7 }}
                            className="relative overflow-visible"
                        >

                            {/* Slanted image */}
                            <div
                                className="relative overflow-hidden rounded-[36px] shadow-[0_35px_90px_rgba(0,0,0,0.45)]"
                                style={{
                                    transform: "rotate(-6deg)",
                                    clipPath: "polygon(10% 0%, 100% 0%, 92% 100%, 0% 100%)",
                                }}
                            >
                                <div className="relative h-[420px] w-[320px] lg:h-[560px] lg:w-[460px]">
                                    <Image
                                        src="/img4.png"
                                        alt="Secure Payments"
                                        fill
                                        className="object-cover scale-110"
                                    />
                                </div>
                            </div>

                            {/* floating stat card bottom-left */}
                            <motion.div
                                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                                animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                                transition={{ duration: 0.6, delay: 0.5 }}
                                className="absolute -bottom-10 -left-8 z-30 w-[220px] overflow-hidden rounded-2xl shadow-[0_25px_70px_rgba(0,0,0,0.45)] animate-float"
                            >
                                <Image
                                    src="/f7.png"
                                    alt="Payment Statistics"
                                    width={220}
                                    height={155}
                                    className="w-full object-cover"
                                />
                            </motion.div>

                            {/* Floating icon bubbles — stacked right side like iZPAY */}
                            <IconBubble
                                icon={Wallet}
                                size="h-28 w-28"
                                iconSize="h-12 w-12"
                                className="-top-4 -right-14"
                                animY={[0, -12]}
                                duration={4}
                            />
                            <IconBubble
                                icon={CreditCard}
                                size="h-32 w-32"
                                iconSize="h-14 w-14"
                                className="top-1/2 -right-20 -translate-y-1/2"
                                animY={[0, 10]}
                                duration={5}
                            />
                            <IconBubble
                                icon={Landmark}
                                size="h-24 w-24"
                                iconSize="h-10 w-10"
                                className="bottom-0 -right-10"
                                animY={[0, -10]}
                                duration={5.5}
                            />
                            <IconBubble
                                icon={ShieldCheck}
                                size="h-24 w-24"
                                iconSize="h-10 w-10"
                                className="top-10 -left-12"
                                animY={[0, 10]}
                                duration={4.8}
                            />

                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}