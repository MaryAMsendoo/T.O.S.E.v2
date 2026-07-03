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

export default function PaymentSection() {
    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef, {
        once: true,
        margin: "-100px",
    });

    const paymentMethods = [
        "Mastercard",
        "Visa",
        "PayPal",
        "Stripe",
    ];

    return (
        <section
            ref={sectionRef}
            style={{ backgroundImage: `url(/images3.png)`, backgroundRepeat: 'no-repeat', backgroundPosition: 'center', backgroundSize: 'cover' }}

            className="relative overflow-hidden py-24 lg:py-32"
        >      {/* Animated Background */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <motion.div
                    className="absolute inset-0"
                    style={{
                        backgroundImage: "url('/vayro-wave-2847.svg')",
                        backgroundPosition: "center",
                        backgroundRepeat: "no-repeat",
                        backgroundSize: "cover",
                        opacity: 0.08,
                    }}
                    animate={{
                        scale: [1, 1.05, 1],
                        rotate: [0, 2, 0],
                    }}
                    transition={{
                        duration: 22,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                />

                <motion.div
                    className="absolute right-[-120px] top-1/2 h-[520px] w-[520px] -translate-y-1/2 rounded-full"
                    style={{
                        background:
                            "radial-gradient(circle, rgba(108,59,203,.15) 0%, transparent 70%)",
                    }}
                    animate={{
                        scale: [1, 1.12, 1],
                        opacity: [0.08, 0.18, 0.08],
                    }}
                    transition={{
                        duration: 7,
                        repeat: Infinity,
                    }}
                />
            </div>
            <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">

                <div className="grid lg:grid-cols-2 gap-20 items-center">

                    {/* LEFT */}

                    <div className="flex flex-col items-start">

                        <motion.h2
                            initial={{ opacity: 0, y: 25 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: .6 }}
                            className="text-3xl lg:text-4xl font-black leading-tight text-text-white"
                            style={{
                                fontFamily: "var(--font-bebas), sans-serif",
                                letterSpacing: "1px",
                            }}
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
                            transition={{ delay: .15 }}
                            className="mt-8 max-w-xl text-sm leading-8 text-text-secondary"
                        >
                            Protect every transaction with milestone escrow,
                            secure settlements, payment tracking, and dispute
                            resolution—all integrated into your entertainment
                            workflow.
                        </motion.p>

                        <h4 className="mt-10 text-lg font-semibold text-text-white">
                            Supported Payments
                        </h4>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: .3 }}
                            className="mt-6 flex flex-wrap gap-5"
                        >
                            {paymentMethods.map((method) => (
                                <div
                                    key={method}
                                    className="rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/15 to-secondary/10 px-7 py-5 text-lg font-semibold text-text-white shadow-[0_12px_35px_rgba(108,59,203,.18)] transition-all duration-300 hover:-translate-y-2 hover:border-primary/50"
                                >
                                    {method}
                                </div>
                            ))}
                        </motion.div>

                    </div>
                    {/* RIGHT */}

                    <div className="relative flex justify-center lg:justify-end">

                        <motion.div
                            initial={{ opacity: 0, x: 40 }}
                            animate={isInView ? { opacity: 1, x: 0 } : {}}
                            transition={{ duration: .7 }}
                            className="relative overflow-visible"
                        >

                            {/* Slanted Image */}

                            <div
                                className="relative overflow-hidden rounded-[36px] rotate-[-6deg] shadow-[0_35px_90px_rgba(0,0,0,.45)]"
                                style={{
                                    clipPath:
                                        "polygon(10% 0%,100% 0%,92% 100%,0% 100%)",
                                }}
                            >
                                <div className="relative h-[420px] w-[320px] lg:h-[620px] lg:w-[520px]">
                                    <Image
                                        src="/img4.png"
                                        alt="Secure Payments"
                                        fill
                                        className="object-cover scale-110"
                                    />
                                </div>
                            </div>
                            {/* Floating Statistics Card */}

                            <motion.div
                                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                                animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                                transition={{
                                    duration: 0.6,
                                    delay: 0.5,
                                }}
                                className="absolute -bottom-10 -left-8 z-30 w-[240px] overflow-hidden rounded-2xl shadow-[0_25px_70px_rgba(0,0,0,.45)]"
                            >
                                <Image
                                    src="/f7.png"
                                    alt="Payment Statistics"
                                    width={240}
                                    height={170}
                                    className="w-full object-cover"
                                />
                            </motion.div>
                            {/* Wallet */}

                            <motion.div
                                animate={{
                                    y: [0, -12, 0],
                                }}
                                transition={{
                                    duration: 4,
                                    repeat: Infinity,
                                }}
                                className="absolute -top-4 -right-14 z-20"
                            >
                                <div className="flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary shadow-[0_0_60px_rgba(108,59,203,.45)]">
                                    <Wallet className="h-12 w-12 text-white" />
                                </div>
                            </motion.div>

                            {/* Credit Card */}

                            <motion.div
                                animate={{
                                    y: [0, 10, 0],
                                }}
                                transition={{
                                    duration: 5,
                                    repeat: Infinity,
                                }}
                                className="absolute top-1/2 -right-20 -translate-y-1/2 z-20"
                            >
                                <div className="flex h-32 w-32 items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary shadow-[0_0_60px_rgba(108,59,203,.45)]">
                                    <CreditCard className="h-14 w-14 text-white" />
                                </div>
                            </motion.div>

                            {/* Bank */}

                            <motion.div
                                animate={{
                                    y: [0, -10, 0],
                                }}
                                transition={{
                                    duration: 5.5,
                                    repeat: Infinity,
                                }}
                                className="absolute bottom-0 -right-10 z-20"
                            >
                                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary shadow-[0_0_60px_rgba(108,59,203,.45)]">
                                    <Landmark className="h-10 w-10 text-white" />
                                </div>
                            </motion.div>

                            {/* Shield */}

                            <motion.div
                                animate={{
                                    y: [0, 10, 0],
                                }}
                                transition={{
                                    duration: 4.8,
                                    repeat: Infinity,
                                }}
                                className="absolute top-10 -left-12 z-20"
                            >
                                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary shadow-[0_0_60px_rgba(108,59,203,.45)]">
                                    <ShieldCheck className="h-10 w-10 text-white" />
                                </div>
                            </motion.div>
                        </motion.div>

                    </div>

                </div>

            </div>

        </section>

    );
}