"use client";

import Link from "next/link";
import { cartCount, useCart } from "@/lib/cart";
import { useI18n } from "@/lib/i18n";
import { useTheme } from "@/lib/theme";
import { useEffect, useState } from "react";
import { ShoppingBagIcon, Bars3Icon, XMarkIcon, GlobeAltIcon, SunIcon, MoonIcon } from "@heroicons/react/24/outline";

const NAV = [
  { href: "/", key: "nav_home" as const },
  { href: "/#services", key: "nav_services" as const },
  { href: "/about", key: "nav_about" as const },
  { href: "/products", key: "nav_shop" as const },
  { href: "/contact", key: "nav_contact" as const },
];

export default function Header() {
  const lines = useCart((s) => s.lines);
  const [mounted, setMounted] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { t, toggleLang } = useI18n();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => setMounted(true), []);

  const count = mounted ? cartCount(lines) : 0;

  return (
    <header className="sticky top-0 z-40 border-b border-gold-200/70 bg-cream/90 backdrop-blur dark:border-stone-700/70 dark:bg-stone-900/90">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6" style={{ direction: "ltr" }}>
        <Link href="/" className="flex items-center gap-1" aria-label="Agency home">
          <span
            aria-hidden
            className="flex h-[46px] w-[46px] items-center justify-center overflow-hidden rounded-full"
          >
            <img
              src="/logo.png"
              alt="Agency"
              width={46}
              height={46}
              className="h-[46px] w-[46px] object-cover"
            />
          </span>
          <span className="font-display text-2xl tracking-wide text-[#2F3D4B] dark:text-white">
            {t("agency")}
          </span>
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium tracking-wide text-stone-600 dark:text-stone-300 md:flex">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-gold-700 dark:hover:text-gold-400">
              {t(item.key)}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            className="flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-3 py-2 text-sm font-medium text-stone-800 shadow-card transition hover:border-gold-400 hover:text-gold-700 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200 dark:hover:border-gold-500 dark:hover:text-gold-400"
            aria-label="Toggle dark mode"
          >
            {theme === "dark" ? <SunIcon className="h-5 w-5" /> : <MoonIcon className="h-5 w-5" />}
          </button>

          <button
            onClick={toggleLang}
            className="flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-3 py-2 text-sm font-medium text-stone-800 shadow-card transition hover:border-gold-400 hover:text-gold-700 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200 dark:hover:border-gold-500 dark:hover:text-gold-400"
            aria-label="Toggle language"
          >
            <GlobeAltIcon className="h-5 w-5" />
            <span className="hidden sm:inline">{t("lang_toggle")}</span>
          </button>

          <Link
            href="/cart"
            className="relative flex items-center gap-2 rounded-full border border-stone-200 bg-white px-4 py-2 text-sm font-medium text-stone-800 shadow-card transition hover:border-gold-400 hover:text-gold-700 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200 dark:hover:border-gold-500 dark:hover:text-gold-400"
            aria-label={`Cart, ${count} items`}
          >
            <ShoppingBagIcon className="h-5 w-5" />
            <span className="hidden sm:inline">{t("cart")}</span>
            {count > 0 && (
              <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-gold-600 px-1 text-xs font-semibold text-white">
                {count}
              </span>
            )}
          </Link>

          <button
            className="rounded-full p-2 text-stone-600 hover:bg-stone-100 dark:text-stone-300 dark:hover:bg-stone-800 md:hidden"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-label="Toggle menu"
          >
            {menuOpen ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="border-t border-gold-200/70 bg-cream px-4 py-3 dark:border-stone-700/70 dark:bg-stone-900 md:hidden">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-sm font-medium text-stone-700 hover:bg-gold-100 dark:text-stone-300 dark:hover:bg-stone-800"
            >
              {t(item.key)}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
