"use client";

import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { FaInstagram, FaXTwitter, FaFacebookF, FaLinkedinIn, FaTiktok } from "react-icons/fa6";
import { cn } from "@/lib/utils";
import Image from "next/image";

// ─── Data ──────────────────────────────────────────────────────────────────
const FOOTER_LINKS = {
  "Other Pages": [
    { label: "Home",     href: "/"         },
    { label: "About Us", href: "/about"    },
    { label: "Services", href: "/services" },
    { label: "Pricing",  href: "/pricing"  },
    { label: "Contact",  href: "/contact"  },
  ],
  "Quick Links": [
    { label: "Privacy Policy",   href: "/privacy"    },
    { label: "Terms of Service", href: "/terms"      },
    { label: "Disclaimer",       href: "/disclaimer" },
    { label: "FAQ",              href: "/faq"        },
    { label: "Career",           href: "/career"     },
  ],
  "Products": [
    { label: "Escrow Payments",     href: "/products/escrow"   },
    { label: "Booking Marketplace", href: "/products/booking"  },
    { label: "AI Chief of Staff",   href: "/products/ai-chief" },
    { label: "Project Management",  href: "/products/projects" },
    { label: "Vendor Discovery",    href: "/products/vendors"  },
  ],
};

const SOCIALS = [
  { icon: FaInstagram,  href: "#", label: "Instagram" },
  { icon: FaXTwitter,   href: "#", label: "Twitter"   },
  { icon: FaFacebookF,  href: "#", label: "Facebook"  },
  { icon: FaLinkedinIn, href: "#", label: "LinkedIn"  },
  { icon: FaTiktok,     href: "#", label: "TikTok"    },
];

const CONTACT_INFO = [
  { icon: Mail,    text: "hello@tose.africa"  },
  { icon: Phone,   text: "+234 000 000 0000"  },
  { icon: MapPin,  text: "Lagos, Nigeria"     },
];

// ─── Footer ────────────────────────────────────────────────────────────────
export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-bg-darker">

      {/* Top glow border */}
      <div
        aria-hidden
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, var(--color-primary) 40%, var(--color-accent-blue) 60%, transparent 100%)",
          opacity: 0.5,
        }}
      />

      {/* Radial glow top-centre */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px]"
        style={{
          background:
            "radial-gradient(ellipse at top, rgba(108,59,203,0.12) 0%, transparent 70%)",
        }}
      />

      {/* BGJar decorator */}
      <img
        aria-hidden
        src="/WaveLine1.svg"
        alt=""
        className="pointer-events-none select-none absolute bottom-0 right-0 w-72 opacity-[0.05]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">       

        {/* ── Main grid ── */}
        <div className="pb-12 grid grid-cols-1 lg:grid-cols-[1.8fr_1fr_1fr_1fr] gap-12">

          {/* Brand column */}
          <div className="flex flex-col gap-5">
            <Link href="/" className="w-fit">
              <Image src="/logo.png" alt="T.O.S.E Logo" width={100} height={30} />
            </Link>

            <p className="text-sm text-text-muted leading-relaxed max-w-xs">
              The Trust Operating System for Entertainment. One platform for
              bookings, escrow, contracts, staffing, and your AI Chief of Staff.
            </p>

            {/* Contact */}
            <div className="flex flex-col gap-3 mt-1">
              {CONTACT_INFO.map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2.5 text-xs text-text-muted">
                  <Icon size={13} className="text-primary shrink-0" />
                  {text}
                </div>
              ))}
            </div>

            {/* Socials */}
            <div className="flex items-center gap-2 mt-1">
              {SOCIALS.map(({ icon: Icon, href, label }) => (
                <Link
                  key={label}
                  href={href}
                  aria-label={label}
                  className={cn(
                    "w-9 h-9 rounded-xl flex items-center justify-center",
                    "bg-white/[0.05] border border-border-dark text-text-muted",
                    "hover:text-text-white hover:bg-primary/20 hover:border-primary/40",
                    "transition-all duration-200"
                  )}
                >
                  <Icon size={15} />
                </Link>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([heading, links]) => (
            <div key={heading} className="flex flex-col gap-4">
              <h4 className="text-xs font-bold text-text-muted uppercase tracking-widest">
                {heading}
              </h4>
              <ul className="flex flex-col gap-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-text-secondary hover:text-text-white transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* ── Bottom bar ── */}
        <div className="py-6 border-t border-border-dark flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-text-muted">
            © {new Date().getFullYear()} T.O.S.E by Major7th Entertainment. All rights reserved.
          </p>
          <p className="text-xs text-text-muted/60">
            Built with trust for the entertainment economy.
          </p>
        </div>
      </div>
    </footer>
  );
}