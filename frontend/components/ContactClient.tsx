"use client";

import { formatPhone, WHATSAPP_NUMBER } from "@/lib/cart";
import { useI18n } from "@/lib/i18n";
import {
  PhoneIcon,
  ChatBubbleLeftRightIcon,
  MapPinIcon,
  ClockIcon,
} from "@heroicons/react/24/outline";

export default function ContactClient() {
  const { lang } = useI18n();

  const isAr = lang === "ar";

  const cards = [
    {
      icon: ChatBubbleLeftRightIcon,
      title: "WhatsApp",
      lines: [formatPhone(), isAr ? "7 أيام، 10:00–22:00" : "7 days, 10:00–22:00"],
      href: `https://wa.me/${WHATSAPP_NUMBER}`,
      cta: isAr ? "تحدث الآن" : "Chat now",
    },
    {
      icon: PhoneIcon,
      title: isAr ? "الهاتف" : "Phone",
      lines: [formatPhone(), isAr ? "سبت–خميس، 10:00–18:00" : "Sat–Thu, 10:00–18:00"],
      href: "tel:+20" + WHATSAPP_NUMBER,
      cta: isAr ? "اتصل بنا" : "Call us",
    },
    {
      icon: MapPinIcon,
      title: isAr ? "ورشة العمل" : "Workshop",
      lines: [isAr ? "القاهرة، مصر" : "Cairo, Egypt", isAr ? "الزيارات بموعد مسبق" : "Visits by appointment"],
      href: "/contact",
      cta: null,
    },
    {
      icon: ClockIcon,
      title: isAr ? "دعم الطلبات" : "Order support",
      lines: ["hello@ezzagency.com", isAr ? "رد خلال 24 ساعة" : "Replies within 24h"],
      href: "mailto:hello@ezzagency.com",
      cta: isAr ? "أرسل لنا بريد إلكتروني" : "Email us",
    },
  ];

  return (
    <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold uppercase tracking-widest2 text-gold-600">
          {isAr ? "نرد بسرعة" : "We reply fast"}
        </p>
        <h1 className="mt-2 font-display text-5xl dark:text-white">
          {isAr ? "تواصل مع إز أجنسي" : "Contact Ezz Agency"}
        </h1>
        <p className="mt-5 leading-relaxed text-stone-600 dark:text-stone-400">
          {isAr
            ? "أسئلة حول مشروع، علامة تجارية، طباعة، هدايا مؤسسية أو طلب موجود؟ تواصل معنا عبر واتساب — إنها أسرع طريقة للحصول على المساعدة."
            : "Questions about a project, branding, print, corporate gifts or an existing order? Reach us on WhatsApp — it's the fastest way to get help."}
        </p>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map(({ icon: Icon, title, lines, href, cta }) => (
          <div key={title} className="rounded-2xl bg-white p-6 shadow-card dark:bg-stone-800 dark:shadow-none">
            <Icon className="h-7 w-7 text-gold-600" />
            <h2 className="mt-4 font-display text-xl dark:text-white">{title}</h2>
            {lines.map((l) => (
              <p key={l} className="mt-1 text-sm text-stone-600 dark:text-stone-400">
                {l}
              </p>
            ))}
            {cta && (
              <a
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="mt-4 inline-block text-sm font-semibold text-gold-700 underline underline-offset-4 dark:text-gold-400"
              >
                {cta} {isAr ? "←" : "→"}
              </a>
            )}
          </div>
        ))}
      </div>

      <div className="mt-14 rounded-3xl bg-stone-900 p-10 text-center text-white sm:p-14 dark:bg-stone-800">
        <h2 className="font-display text-3xl">
          {isAr ? "كميات أو مخصص؟ لنتحدث." : "Bulk or bespoke? Let's talk."}
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-stone-300">
          {isAr
            ? "الأندية والاتحادات والشركات: ميداليات وعملات وجوائز مخصصة بعلامتك التجارية، تُسلّل في الموعد."
            : "Clubs, federations and companies: custom medals, coins and awards with your branding, delivered on deadline."}
        </p>
        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
            isAr ? "مرحباً إز أجنسي، أريد عرض سعر لمشروع." : "Hi Ezz Agency, I'd like a quote for a project."
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-block rounded-full bg-gold-600 px-10 py-4 text-sm font-semibold uppercase tracking-wide text-white transition hover:bg-gold-500"
        >
          {isAr ? "احصل على عرض سعر" : "Request a quote"}
        </a>
      </div>
    </section>
  );
}
