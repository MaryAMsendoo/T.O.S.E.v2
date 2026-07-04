"use client";

import Image from "next/image";
import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { TrendingUp, Users, Calendar, DollarSign } from "lucide-react";

export default function AnalyticsSection() {
    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

    return (
        <section ref={sectionRef} className="relative overflow-hidden py-24 lg:py-32">

            {/* Animated SVG Background */}
            <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden">
                <motion.div
                    className="absolute w-full h-full"
                    style={{
                        backgroundImage: `url('/PolygonLuminary.svg')`,
                        backgroundRepeat: "no-repeat",
                        backgroundPosition: "center",
                        backgroundSize: "cover",
                        opacity: 0.2,
                    }}
                    animate={{
                        scale: [1, 1.05, 1],
                        rotate: [0, 3, 0, -3, 0],
                    }}
                    transition={{
                        duration: 25,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                />

                <motion.div
                    className="absolute w-[140%] h-[140%] -top-[20%] -left-[20%]"
                    style={{
                        backgroundImage: `url('/PolygonLuminary1.svg')`,
                        backgroundRepeat: "no-repeat",
                        backgroundPosition: "center",
                        backgroundSize: "contain",
                        opacity: 0.02,
                    }}
                    animate={{
                        rotate: [0, -360],
                    }}
                    transition={{
                        duration: 80,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                />
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">

                <div className="grid lg:grid-cols-2 gap-6">
                    {/* Left Column - Header */}
                    <div className="mb-12 md:mt-20 flex w-full flex-col items-start gap-12 lg:mb-0">
                        <div className="flex flex-col gap-6 text-left">
                            <motion.h2
                                initial={{ opacity: 0, y: 20 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.6, delay: 0.1 }}
                                className="text-3xl lg:text-4xl font-black text-text-white leading-[1.1]"
                                style={{
                                    fontFamily: "var(--font-bebas), sans-serif",
                                    letterSpacing: "1px",
                                }}
                            >
                                Enjoy Various Merchant's <br />
                                <span className="text-brand-gradient">
                                    Promos & Insights
                                </span>
                            </motion.h2>

                            <motion.p
                                initial={{ opacity: 0, y: 16 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.6, delay: 0.2 }}
                                className="max-w-xl text-sm leading-relaxed text-text-secondary lg:text-base"
                            >
                                Track your event business performance, discover merchant
                                promotions, and make data-driven decisions with T.O.S.E
                                analytics.
                            </motion.p>
                        </div>

                        <motion.button
                            initial={{ opacity: 0, y: 10 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.5, delay: 0.3 }}
                            className="self-start rounded-xl bg-gradient-to-r from-primary to-secondary px-6 py-3 text-sm font-semibold text-white whitespace-nowrap transition-all duration-300 hover:shadow-[0_0_40px_rgba(108,59,203,0.3)]"
                        >
                            Get Started
                        </motion.button>
                    </div>

                    {/* Right Column - Image with floating elements */}
                    <div className="relative flex justify-center lg:justify-end">
                        <motion.div
                            initial={{ opacity: 0, x: 40 }}
                            animate={isInView ? { opacity: 1, x: 0 } : {}}
                            transition={{ duration: .8, delay: .35 }}
                            className="relative w-[330px] h-[430px] lg:w-[560px] lg:h-[650px]"
                        >

                            {/* IMAGE */}

                            <div
                                className="absolute inset-0 rounded-[36px] rotate-[-6deg] shadow-[0_35px_90px_rgba(0,0,0,.45)] overflow-hidden"
                                style={{
                                    clipPath: "polygon(10% 0%,100% 0%,92% 100%,0% 100%)",
                                }}
                            >
                                <Image
                                    src="/img7.png"
                                    alt="Analytics Dashboard"
                                    fill
                                    className="object-cover scale-110"
                                />
                            </div>

                            {/* TOP RIGHT ICON */}

                            <motion.div
                                animate={{ y: [0, -10, 0] }}
                                transition={{ duration: 4, repeat: Infinity }}
                                className="absolute -top-10 right-2 z-30"
                            >
                                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-secondary shadow-[0_18px_45px_rgba(108,59,203,.45)] flex items-center justify-center">
                                    <TrendingUp size={38} className="text-white" />
                                </div>
                            </motion.div>

                            {/* MIDDLE RIGHT ICON */}

                            <motion.div
                                animate={{ y: [0, 10, 0] }}
                                transition={{ duration: 5, repeat: Infinity }}
                                className="absolute top-52 -right-14 z-30"
                            >
                                <div className="w-28 h-28 rounded-full bg-gradient-to-br from-primary to-secondary shadow-[0_18px_45px_rgba(108,59,203,.45)] flex items-center justify-center">
                                    <Users size={42} className="text-white" />
                                </div>
                            </motion.div>

                            {/* LOWER RIGHT ICON */}

                            <motion.div
                                animate={{ y: [0, -12, 0] }}
                                transition={{ duration: 6, repeat: Infinity }}
                                className="absolute bottom-8 right-8 z-30"
                            >
                                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-secondary shadow-[0_18px_45px_rgba(108,59,203,.45)] flex items-center justify-center">
                                    <DollarSign size={34} className="text-white" />
                                </div>
                            </motion.div>

                            {/* LOWER CENTER ICON */}

                            <motion.div
                                animate={{ y: [0, 12, 0] }}
                                transition={{ duration: 5.5, repeat: Infinity }}
                                className="absolute -bottom-12 left-1/2 -translate-x-1/2 z-30"
                            >
                                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-secondary shadow-[0_18px_45px_rgba(108,59,203,.45)] flex items-center justify-center">
                                    <Calendar size={30} className="text-white" />
                                </div>
                            </motion.div>

                            {/* FLOATING STATISTICS CARD */}

                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                animate={
                                    isInView
                                        ? {
                                            opacity: 1,
                                            y: [0, -8, 0],
                                        }
                                        : {}
                                }
                                transition={{
                                    delay: 1,
                                    duration: 5,
                                    repeat: Infinity,
                                }}
                                className="absolute -bottom-4 -left-10 z-40 w-[240px] rounded-2xl overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,.45)]"
                            >
                                <Image
                                    src="/f10.png"
                                    alt="Statistics"
                                    width={240}
                                    height={120}
                                    className="w-full"
                                />
                            </motion.div>

                        </motion.div>

                    </div>
                </div>
            </div>
        </section>
    );
}