"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import Image from "next/image";

// ─── Nav data ─────────────────────────────────────────────────────────────
const NAV_LINKS = [
  { label: "HOME", href: "/" },
  { label: "ABOUT US", href: "/about" },
  { label: "SERVICES", href: "/services" },
  {
    label: "PAGES",
    href: "#",
    children: [
      { label: "PRICING PLAN", href: "/pricing" },
      { label: "FAQ",          href: "/faq"     },
      { label: "TEAM",         href: "/team"    },
      { label: "CAREER",       href: "/career"  },
      { label: "MEDIA",        href: "/media"   },
    ],
  },
  {
    label: "CONTACT US",
    href: "#",
    children: [
      { label: "CONTACT", href: "/contact" },
      { label: "SUPPORT", href: "/support" },
    ],
  },
];

// ─── Helpers ───────────────────────────────────────────────────────────────
// Returns true if this nav item or any of its children matches current path
function useIsActive(link: typeof NAV_LINKS[0]) {
  const pathname = usePathname();
  if (link.href !== "#" && (pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href)))) {
    return true;
  }
  if (link.children) {
    return link.children.some(
      (child) => pathname === child.href || pathname.startsWith(child.href)
    );
  }
  return false;
}

// ─── Dropdown ──────────────────────────────────────────────────────────────
function Dropdown({
  items,
  pathname,
}: {
  items: { label: string; href: string }[];
  pathname: string;
}) {
  return (
    <motion.ul
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit  ={{ opacity: 0, y: 6 }}
      transition={{ duration: 0.18, ease: "easeOut" }}
      className={cn(
        "absolute top-full left-0",
        "min-w-[200px] py-2 z-50",
        "bg-[#12122b] border border-white/[0.08]",
        "shadow-[0_16px_48px_rgba(0,0,0,0.6)]"
      )}
    >
      {items.map((item) => {
        const childActive = pathname === item.href || pathname.startsWith(item.href);
        return (
          <li key={item.label}>
            <Link
              href={item.href}
              className={cn(
                "block px-6 py-3 text-xs font-bold tracking-widest transition-colors duration-150",
                childActive
                  ? "text-[#8176ff] bg-white/[0.04]"
                  : "text-white/70 hover:text-white hover:bg-white/[0.05]"
              )}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </motion.ul>
  );
}

// ─── Single nav item ───────────────────────────────────────────────────────
function NavItem({ link }: { link: typeof NAV_LINKS[0] }) {
  const pathname  = usePathname();
  const isActive  = useIsActive(link);
  const [open, setOpen] = useState(false);
  const timerRef  = useRef<ReturnType<typeof setTimeout> | null>(null);

  const show = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setOpen(true);
  };
  const hide = () => {
    timerRef.current = setTimeout(() => setOpen(false), 120);
  };

  // Active style shared between button and link
  const activeClass  = "text-[#8176ff]";
  const defaultClass = "text-white/80 hover:text-[#8176ff]";

  return (
    <li
      className="relative"
      onMouseEnter={show}
      onMouseLeave={hide}
    >
      {link.children ? (
        <button
          className={cn(
            "flex items-center gap-1 px-4 py-2",
            "text-xs font-bold tracking-widest transition-colors duration-200",
            isActive || open ? activeClass : defaultClass
          )}
        >
          {link.label}
          {/* Purple underline indicator when active */}
          <ChevronDown
            size={12}
            className={cn(
              "transition-transform duration-200",
              open && "rotate-180"
            )}
          />
        </button>
      ) : (
        <Link
          href={link.href}
          className={cn(
            "relative flex items-center px-4 py-2",
            "text-xs font-bold tracking-widest transition-colors duration-200",
            isActive ? activeClass : defaultClass
          )}
        >
          {link.label}
          {/* Animated underline on active */}
          {isActive && (
            <motion.span
              layoutId="nav-underline"
              className="absolute bottom-0 left-4 right-4 h-[2px] rounded-full"
              style={{ background: "#8176ff" }}
              transition={{ type: "spring", stiffness: 380, damping: 30 }}
            />
          )}
        </Link>
      )}

      <AnimatePresence>
        {link.children && open && (
          <Dropdown items={link.children} pathname={pathname} />
        )}
      </AnimatePresence>
    </li>
  );
}

// Main Navbar 
export default function Navbar() {
  const pathname   = usePathname();
  const [scrolled,   setScrolled  ] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          scrolled
            ? "bg-[#0e0e1f]/90 backdrop-blur-xl shadow-[0_4px_30px_rgba(0,0,0,0.4)] border-b border-white/[0.06]"
            : "bg-transparent"
        )}
      >
        <nav className="max-w-7xl mx-auto px-6 lg:px-12 h-[72px] flex items-center justify-between gap-8">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <div
              className="flex items-center justify-center font-black text-white text-sm"
            >
              <Image src="/logo.png" alt="Logo" width={100} height={30} />
            </div>
            
          </Link>

          {/* Desktop links */}
          <ul className="hidden lg:flex items-center gap-0">
            {NAV_LINKS.map((link) => (
              <NavItem key={link.label} link={link} />
            ))}
          </ul>

          {/* GET STARTED */}
          <div className="hidden lg:block shrink-0">
            <Link
              href="/get-started"
              className={cn(
                "inline-block px-7 py-3 rounded-full",
                "text-xs font-black tracking-widest text-white",
                "transition-all duration-300 hover:scale-105",
                "hover:shadow-[0_0_32px_rgba(129,118,255,0.55)]"
              )}
              style={{ background: "linear-gradient(135deg, #7b6ff0 0%, #6c63ff 100%)" }}
            >
              GET STARTED
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden text-white/70 hover:text-white p-2 transition-colors"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0   }}
            exit  ={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className={cn(
              "fixed top-[72px] left-0 right-0 z-40 lg:hidden",
              "bg-[#12122b]/97 backdrop-blur-xl border-b border-white/[0.08]",
              "px-6 py-6 flex flex-col gap-1"
            )}
          >
            {NAV_LINKS.map((link) => {
              const mobileActive =
                link.href !== "#"
                  ? pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href))
                  : link.children?.some((c) => pathname === c.href || pathname.startsWith(c.href));

              return (
                <div key={link.label}>
                  <Link
                    href={link.href === "#" ? (link.children?.[0]?.href ?? "#") : link.href}
                    className={cn(
                      "block px-2 py-3 text-xs font-black tracking-widest transition-colors border-b border-white/[0.05]",
                      mobileActive ? "text-[#8176ff]" : "text-white/70 hover:text-white"
                    )}
                  >
                    {link.label}
                  </Link>
                  {link.children && (
                    <div className="ml-4 mt-1 mb-2 flex flex-col gap-0.5">
                      {link.children.map((child) => {
                        const childActive = pathname === child.href || pathname.startsWith(child.href);
                        return (
                          <Link
                            key={child.label}
                            href={child.href}
                            className={cn(
                              "block px-2 py-2 text-xs font-bold tracking-widest transition-colors",
                              childActive ? "text-[#8176ff]" : "text-white/40 hover:text-white/80"
                            )}
                          >
                            {child.label}
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}

            <div className="mt-4 pt-4">
              <Link
                href="/get-started"
                className="block text-center text-xs font-black tracking-widest text-white py-3.5 rounded-full"
                style={{ background: "linear-gradient(135deg, #7b6ff0, #6c63ff)" }}
              >
                GET STARTED
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}