"use client";

import Link from "next/link";
import NewsletterForm from "@/components/NewsletterForm";
import { useI18n } from "@/lib/i18n";
import { WHATSAPP_NUMBER } from "@/lib/cart";

export default function Footer() {
  const { t } = useI18n();

  return (
    <footer className="mt-24 bg-stone-900 text-stone-300 dark:bg-black dark:text-stone-400">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-display text-2xl text-white">
            Ezz <span className="text-gold-500">{t("agency")}</span>
          </p>
          <p className="mt-4 text-sm leading-relaxed text-stone-400">
            {t("footer_desc")}
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-widest2 text-gold-500">
            {t("services_col")}
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link href="/#services" className="transition hover:text-white dark:hover:text-gold-400">
                {t("brand_identity")}
              </Link>
            </li>
            <li>
              <Link href="/#services" className="transition hover:text-white dark:hover:text-gold-400">
                {t("service_marketing")}
              </Link>
            </li>
            <li>
              <Link href="/#services" className="transition hover:text-white dark:hover:text-gold-400">
                {t("service_print")}
              </Link>
            </li>
            <li>
              <Link href="/products" className="transition hover:text-white dark:hover:text-gold-400">
                {t("service_gifts")}
              </Link>
            </li>
            <li>
              <Link href="/#services" className="transition hover:text-white dark:hover:text-gold-400">
                {t("service_dev")}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-widest2 text-gold-500">
            {t("support_col")}
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link href="/contact" className="transition hover:text-white dark:hover:text-gold-400">
                {t("contact_us")}
              </Link>
            </li>
            <li>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-white dark:hover:text-gold-400"
              >
                {t("whatsapp")}
              </a>
            </li>
            <li>
              <Link href="/orders/1" className="transition hover:text-white dark:hover:text-gold-400">
                {t("track_order")}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-widest2 text-gold-500">
            {t("newsletter_col")}
          </h3>
          <p className="mt-4 text-sm text-stone-400">
            {t("newsletter_desc")}
          </p>
          <div className="mt-4">
            <NewsletterForm />
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-6 text-center text-xs text-stone-500">
        {t("copyright").replace("{year}", String(new Date().getFullYear()))}
      </div>
    </footer>
  );
}
