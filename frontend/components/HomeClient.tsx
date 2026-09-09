"use client";

import Image from "next/image";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { useI18n } from "@/lib/i18n";
import { WHATSAPP_NUMBER } from "@/lib/cart";
import { Category, Product } from "@/lib/types";
import {
  PaintBrushIcon,
  MegaphoneIcon,
  PrinterIcon,
  GiftIcon,
  CodeBracketIcon,
} from "@heroicons/react/24/outline";

export default function HomeClient({
  featured,
  categories,
}: {
  featured: Product[];
  categories: Category[];
}) {
  const { lang, t } = useI18n();

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-stone-900 text-white">
        <video
          aria-hidden
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source src="/videos/vediohero%20-%20Trim.mp4" type="video/mp4" />
        </video>
        <div aria-hidden className="absolute inset-0 bg-stone-900/60" />
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.14]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 30%, #d4882f 0, transparent 45%), radial-gradient(circle at 85% 70%, #d4882f 0, transparent 40%)",
          }}
        />

        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:py-32">
          <p className="text-sm font-semibold uppercase tracking-widest2 text-gold-400">
            {t("hero_tag")}
          </p>
          <h1 className="mt-4 max-w-2xl font-display text-4xl leading-tight sm:text-6xl">
            {lang === "ar" ? (
              <>
                كن مع <em className="text-gold-400 not-italic">إز أجنسي</em>
              </>
            ) : (
              <>
                {t("hero_title").split("Ezz Agency")[0]}
                <em className="text-gold-400 not-italic">Ezz Agency</em>
                {t("hero_title").split("Ezz Agency")[1]}
              </>
            )}
          </h1>
          <p className="mt-6 max-w-xl text-2xl text-stone-200">
            {t("hero_subtitle")}
          </p>
          <p className="mt-4 max-w-xl font-display text-lg italic text-stone-300">
            {t("hero_desc")}
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/#services"
              className="rounded-full bg-gold-600 px-8 py-3.5 text-sm font-semibold uppercase tracking-wide text-white transition hover:bg-gold-500"
            >
              {t("hero_cta_services")}
            </Link>
            <Link
              href="/products"
              className="rounded-full border border-white/30 px-8 py-3.5 text-sm font-semibold uppercase tracking-wide text-white transition hover:border-gold-400 hover:text-gold-400"
            >
              {t("hero_cta_shop")}
            </Link>
          </div>
        </div>
      </section>

      {/* About Us */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-stone-200 shadow-lift dark:bg-stone-800">
            <Image
              src="/logo.png"
              alt="Ezz Agency studio"
              fill
              className="object-contain p-8"
            />
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest2 text-gold-600">
              {t("about_label")}
            </p>
            <p className="mt-6 leading-relaxed text-stone-600 dark:text-stone-400">
              {t("about_p1")}
            </p>
            <p className="mt-4 leading-relaxed text-stone-600 dark:text-stone-400">
              {t("about_billboard")}
            </p>
            <p className="mt-4 leading-relaxed text-stone-600 dark:text-stone-400">
              {t("about_p2")}
            </p>
            <Link
              href="/about"
              className="mt-8 inline-block rounded-full bg-stone-900 px-8 py-3.5 text-sm font-semibold uppercase tracking-wide text-white transition hover:bg-stone-700 dark:bg-gold-600 dark:hover:bg-gold-500"
            >
              {t("about_cta")}
            </Link>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-20 sm:px-6">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest2 text-gold-600">
            {t("services_label")}
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl dark:text-white">{t("services_title")}</h2>
          <p className="mx-auto mt-4 max-w-2xl text-stone-600 dark:text-stone-400">
            {t("services_desc")}
          </p>
        </div>

        <div className="mt-14 grid justify-items-center gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { icon: PaintBrushIcon, title: t("service_brand"), body: t("service_brand_desc") },
            { icon: MegaphoneIcon, title: t("service_marketing"), body: t("service_marketing_desc") },
            { icon: PrinterIcon, title: t("service_print"), body: t("service_print_desc") },
            { icon: GiftIcon, title: t("service_gifts"), body: t("service_gifts_desc") },
            { icon: CodeBracketIcon, title: t("service_dev"), body: t("service_dev_desc") },
          ].map(({ icon: Icon, title, body }) => (
            <div
              key={title}
              className="rounded-2xl bg-white p-8 text-center shadow-card transition hover:-translate-y-1 hover:shadow-lift dark:bg-stone-800 dark:shadow-none"
            >
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gold-100 dark:bg-gold-900/30">
                <Icon className="h-6 w-6 text-gold-600" />
              </div>
              <h3 className="mt-5 font-display text-xl text-stone-900 dark:text-white">{title}</h3>
              <p className={`mt-3 text-sm leading-relaxed text-stone-600 dark:text-stone-400 ${lang === "ar" ? "text-right" : "text-left"}`}>{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Category strip */}
      {categories.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/products"
              className="rounded-full border border-gold-500/50 bg-gold-100 px-5 py-2 text-sm font-medium text-gold-800 transition hover:bg-gold-200 dark:bg-gold-900/30 dark:text-gold-300 dark:hover:bg-gold-800/40"
            >
              {t("all")}
            </Link>
            {categories.map((c) => (
              <Link
                key={c.id}
                href={`/products?category=${c.slug}`}
                className="rounded-full border border-stone-300 bg-white px-5 py-2 text-sm font-medium text-stone-700 transition hover:border-gold-500 hover:text-gold-700 dark:border-stone-600 dark:bg-stone-800 dark:text-stone-300 dark:hover:border-gold-500 dark:hover:text-gold-400"
              >
                {c.name}
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Featured products */}
      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest2 text-gold-600">
              {t("featured_label")}
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl dark:text-white">{t("featured_title")}</h2>
          </div>
          <Link
            href="/products"
            className="hidden text-sm font-semibold text-gold-700 underline underline-offset-4 sm:block dark:text-gold-400"
          >
            {t("featured_viewall")}
          </Link>
        </div>

        {featured.length === 0 ? (
          <p className="mt-10 rounded-2xl border border-dashed border-stone-300 p-10 text-center text-stone-500 dark:border-stone-600 dark:text-stone-400">
            {t("featured_empty")}
          </p>
        ) : (
          <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {featured.slice(0, 8).map((p, i) => (
              <ProductCard key={p.id} product={p} priority={i < 4} />
            ))}
          </div>
        )}
      </section>

      {/* Value props */}
      <section className="border-y border-gold-200/60 bg-cream-deep dark:border-stone-700/60 dark:bg-stone-800">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-14 text-center sm:grid-cols-3 sm:px-6">
          {[
            { title: t("value1_title"), body: t("value1_body") },
            { title: t("value2_title"), body: t("value2_body") },
            { title: t("value3_title"), body: t("value3_body") },
          ].map((v) => (
            <div key={v.title}>
              <h3 className="font-display text-xl text-stone-900 dark:text-white">{v.title}</h3>
              <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-stone-600 dark:text-stone-400">{v.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Editorial CTA */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-lift">
            {featured[0]?.images[1] ? (
              <Image
                src={featured[0].images[1].image_url}
                alt={featured[0].name}
                fill
                className="object-cover"
              />
            ) : (
              <video
                src="/videos/Medals - Trim.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="h-full w-full object-cover"
              />
            )}
          </div>
          <div>
            <p className="text-base font-semibold uppercase tracking-widest2 text-gold-600 -mt-6">
              {t("cta_label")}
            </p>
            <h2 className="mt-3 font-display text-3xl leading-tight sm:text-4xl text-[#B96C24] dark:text-gold-400">
              {t("cta_title")}
            </h2>
            <p className="mt-5 leading-relaxed text-stone-600 dark:text-stone-400">
              {t("cta_desc")}
            </p>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lang === "ar" ? "مرحباً إز أجنسي، أريد عرض سعر لمشروع." : "Hi Ezz Agency, I'd like a quote for a project.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-block rounded-full bg-stone-900 px-8 py-3.5 text-sm font-semibold uppercase tracking-wide text-white transition hover:bg-stone-700 dark:bg-gold-600 dark:hover:bg-gold-500"
            >
              {t("cta_button")}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
