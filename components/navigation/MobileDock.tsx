/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Home, ShoppingBag, Sparkles, ShoppingCart, Mail } from "lucide-react";
import { useCartStore, useCartCount } from "@/lib/store";

const LINKS = [
  { href: "/", label: "Home", icon: Home },
  { href: "/shop", label: "Shop", icon: ShoppingBag },
  { href: "/her-story", label: "Her", icon: Sparkles },
  { href: "/contact", label: "Contact", icon: Mail },
];

export function MobileDock() {
  const pathname = usePathname();
  const openCart = useCartStore((s) => s.openCart);
  const count = useCartCount();
  const lastAddedAt = useCartStore((s) => s.lastAddedAt);

  const [pulse, setPulse] = useState(false);

  useEffect(() => {
    if (lastAddedAt === 0) return;
    setPulse(true);
    const t = setTimeout(() => setPulse(false), 600);
    return () => clearTimeout(t);
  }, [lastAddedAt]);

  return (
    <motion.nav
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 25, delay: 0.3 }}
      className="lg:hidden fixed bottom-5 left-1/2 -translate-x-1/2 z-50"
    >
      <div className="liquid-glass flex items-center gap-0.5 px-1.5 py-1.5 rounded-full">
        {LINKS.map((link) => {
          const active =
            link.href === "/"
              ? pathname === "/"
              : pathname.startsWith(link.href);
          const Icon = link.icon;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`relative flex items-center gap-1.5 px-3 py-2.5 rounded-full text-xs transition-colors ${
                active ? "text-white" : "text-sand/60 hover:text-sand"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="mobile-dock-active"
                  className="absolute inset-0 bg-terracotta rounded-full"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <Icon size={15} className="relative z-10" />
              <span className="relative z-10">{link.label}</span>
            </Link>
          );
        })}

        <button
          onClick={openCart}
          aria-label="Open cart"
          className="relative flex items-center gap-1.5 px-3 py-2.5 rounded-full text-xs text-sand/60 hover:text-sand transition-colors"
        >
          <motion.div
            animate={pulse ? { scale: [1, 1.25, 1] } : { scale: 1 }}
            transition={{ duration: 0.4 }}
            className="relative"
          >
            <ShoppingCart size={15} />
            {count > 0 && (
              <motion.span
                key={count}
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
                className="absolute -top-2 -right-2 bg-terracotta text-white text-[10px] font-bold rounded-full min-w-[16px] h-[16px] flex items-center justify-center px-1"
              >
                {count}
              </motion.span>
            )}
          </motion.div>
          <span>Bag</span>
        </button>
      </div>
    </motion.nav>
  );
}