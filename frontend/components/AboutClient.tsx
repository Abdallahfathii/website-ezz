"use client";

import Image from "next/image";
import Link from "next/link";
import { useI18n } from "@/lib/i18n";
import { WHATSAPP_NUMBER } from "@/lib/cart";
import {
  PaintBrushIcon,
  MegaphoneIcon,
  PrinterIcon,
  GiftIcon,
  CodeBracketIcon,
  ShieldCheckIcon,
  TrophyIcon,
  HeartIcon,
  SparklesIcon,
} from "@heroicons/react/24/outline";

export default function AboutClient() {
  const { lang, t } = useI18n();

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-stone-900 text-white">
        <div className="absolute inset-0 opacity-[0.08]">
          <div
            className="h-full w-full"
            style={{
              backgroundImage:
                "radial-gradient(circle at 30% 40%, #d4882f 0, transparent 50%), radial-gradient(circle at 75% 65%, #d4882f 0, transparent 45%)",
            }}
          />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 py-24 text-center sm:px-6 lg:py-32">
          <p className="text-sm font-semibold uppercase tracking-widest2 text-gold-400">
            {t("about_hero_label")}
          </p>
          <h1 className="mt-4 font-display text-4xl leading-tight sm:text-6xl">
            {t("about_hero_title").split(".")[0]}.
            <em className="text-gold-400 not-italic">{t("about_hero_title").split(". ")[1]}</em>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-stone-300">
            {t("about_hero_desc")}
          </p>
        </div>
      </section>

      {/* Who we are */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-stone-200 shadow-lift dark:bg-stone-800">
            <Image src="/logo.png" alt="Ezz Agency studio" fill className="object-contain p-8" />
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest2 text-gold-600">
              {t("about_label")}
            </p>
            <h2 className="mt-3 font-display text-3xl leading-tight sm:text-4xl dark:text-white">
              {t("who_title")}
            </h2>
            <p className="mt-6 leading-relaxed text-stone-600 dark:text-stone-400">{t("about_p1")}</p>
            <p className="mt-4 leading-relaxed text-stone-600 dark:text-stone-400">{t("about_billboard")}</p>
            <p className="mt-4 leading-relaxed text-stone-600 dark:text-stone-400">{t("about_p2")}</p>
          </div>
        </div>
      </section>

      {/* Services overview */}
      <section className="border-y border-gold-200/60 bg-cream-deep dark:border-stone-700/60 dark:bg-stone-800">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-widest2 text-gold-600">
              {t("services_label")}
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl dark:text-white">{t("services_title")}</h2>
            <p className="mx-auto mt-4 max-w-2xl text-stone-600 dark:text-stone-400">{t("services_desc")}</p>
          </div>

          <div className="mt-14 grid justify-items-center gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: PaintBrushIcon, title: t("service_brand"), body: t("service_brand_desc") },
              { icon: MegaphoneIcon, title: t("service_marketing"), body: t("service_marketing_desc") },
              { icon: PrinterIcon, title: t("service_print"), body: t("service_print_desc") },
              { icon: GiftIcon, title: t("service_gifts"), body: t("service_gifts_desc") },
              { icon: CodeBracketIcon, title: t("service_dev"), body: t("service_dev_desc") },
            ].map(({ icon: Icon, title, body }) => (
              <div key={title} className="rounded-2xl bg-white p-8 text-center shadow-card transition hover:-translate-y-1 hover:shadow-lift dark:bg-stone-900 dark:shadow-none">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gold-100 dark:bg-gold-900/30">
                  <Icon className="h-6 w-6 text-gold-600" />
                </div>
                <h3 className="mt-5 font-display text-xl text-stone-900 dark:text-white">{title}</h3>
<p className={`mt-3 text-sm leading-relaxed text-stone-600 dark:text-stone-400 ${lang === "ar" ? "text-right" : "text-left"}`}>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-[#2F3D4B] px-4 py-20 sm:px-6 dark:bg-stone-900">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-widest2 text-gold-400">{t("values_label")}</p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl text-white">{t("values_title")}</h2>
          </div>
          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: ShieldCheckIcon, title: t("value_quality"), body: t("value_quality_desc") },
              { icon: TrophyIcon, title: t("value_achievement"), body: t("value_achievement_desc") },
              { icon: HeartIcon, title: t("value_crafted"), body: t("value_crafted_desc") },
              { icon: SparklesIcon, title: t("value_custom"), body: t("value_custom_desc") },
            ].map(({ icon: Icon, title, body }) => (
              <div key={title} className="rounded-2xl bg-white/10 p-8 text-center dark:bg-white/5">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gold-100/20">
                  <Icon className="h-7 w-7 text-gold-400" />
                </div>
                <h3 className="mt-5 font-display text-xl text-white">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-gray-300">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How we work */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest2 text-gold-600">{t("how_label")}</p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl dark:text-white">{t("how_title")}</h2>
        </div>
        <div className="relative mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { step: "01", title: t("step1"), body: t("step1_desc") },
            { step: "02", title: t("step2"), body: t("step2_desc") },
            { step: "03", title: t("step3"), body: t("step3_desc") },
            { step: "04", title: t("step4"), body: t("step4_desc") },
          ].map(({ step, title, body }) => (
            <div key={step} className="relative text-center">
              <span className="text-6xl font-bold text-gold-200">{step}</span>
              <h3 className="mt-2 font-display text-xl text-stone-900 dark:text-white">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-stone-600 dark:text-stone-400">{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-stone-900 py-20 text-center text-white">
        <div className="mx-auto max-w-2xl px-4">
          <h2 className="font-display text-3xl sm:text-4xl">{t("cta_bottom_title")}</h2>
          <p className="mt-4 text-stone-300">{t("cta_bottom_desc")}</p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="rounded-full bg-gold-600 px-8 py-3.5 text-sm font-semibold uppercase tracking-wide text-white transition hover:bg-gold-500"
            >
              {t("cta_start")}
            </Link>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lang === "ar" ? "مرحباً إز أجنسي، أريد مناقشة مشروع." : "Hi Ezz Agency, I'd like to discuss a project.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/30 px-8 py-3.5 text-sm font-semibold uppercase tracking-wide text-white transition hover:border-gold-400 hover:text-gold-400"
            >
              {t("cta_whatsapp")}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
