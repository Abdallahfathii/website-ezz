"use client";

import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from "react";

type Lang = "en" | "ar";
const LANG_KEY = "ezz_lang";

const translations = {
  // Header
  nav_home: { en: "Home", ar: "الرئيسية" },
  nav_services: { en: "Services", ar: "الخدمات" },
  nav_about: { en: "About us", ar: "من نحن" },
  nav_shop: { en: "Shop", ar: "المتجر" },
  nav_contact: { en: "Contact", ar: "تواصل معنا" },
  agency: { en: "Agency", ar: "وكالة" },
  cart: { en: "Cart", ar: "السلة" },

  // Home Hero
  hero_tag: { en: "To Be Trend", ar: "لتكن صاحب الترند" },
  hero_title: { en: "Be With Ezz Agency", ar: "كن مع إز أجنسي" },
  hero_subtitle: { en: "Your partners in success every step of the way", ar: "شركاء نجاحك في كل خطوة" },
  hero_desc: { en: "A full creative & branding agency — identity, marketing, print, corporate gifts and premium awards under one roof.", ar: "وكالة إبداعية متكاملة — الهوية، التسويق، الطباعة، الهدايا المؤسسية والجوائز الراقية تحت سقف واحد." },
  hero_cta_services: { en: "Explore our services", ar: "استكشف خدماتنا" },
  hero_cta_shop: { en: "Shop awards & gifts", ar: "تسوق الجوائز والهدايا" },

  // About section (home)
  about_label: { en: "About us", ar: "من نحن" },
  about_p1: { en: "Ezz Agency is an Egyptian full-service creative & branding agency dedicated to helping brands stand out. From the first sketch to the final delivery, every project is crafted with care.", ar: "إز أجنسي وكالة إبداعية مصرية متكاملة مكرسة لمساعدة العلامات التجارية على التميز. من أول مخطط إلى التسليم النهائي، كل مشروع مصمم بعناية." },
  about_billboard: { en: "The largest advertising screen in Sadat City, measuring 8m x 3m and 5m high, is located in the heart of the city's financial and business district. This strategic location ensures your advertisement reaches thousands of eyes daily, helping you to spread quickly and build a strong presence for your brand in the city's most important commercial area.", ar: "أكبر شاشة إعلانية في مدينة السادات بمقاس 8م × 3م وارتفاع 5م، في قلب منطقة المال والأعمال وسط المدينة.. موقع استراتيجي يضمن وصول إعلانك لآلاف العيون يومياً، ويساعدك على سرعة الانتشار وبناء حضور قوي لبراندك في أهم منطقة تجارية بالمدينة." },
  about_p2: { en: "We work with startups, sports clubs, corporations and institutions across Egypt — delivering identity, marketing, print, corporate gifts and premium awards that people are proud to keep for a lifetime.", ar: "نعمل مع الشركات الناشئة والأندية الرياضية والشركات والمؤسسات في جميع أنحاء مصر — نقدم الهوية والتسويق والطباعة والهدايا المؤسسية والجوائز الراقية التي يفخر الناس بالاحتفاظ بها مدى الحياة." },
  about_cta: { en: "Learn more about us", ar: "اعرف المزيد عنا" },

  // Services
  services_label: { en: "What we do", ar: "ما نقدمه" },
  services_title: { en: "Full-service agency", ar: "وكالة متكاملة" },
  services_desc: { en: "One team for your entire project — from the first idea to the final product, delivered on time and on brand.", ar: "فريق واحد لكل مشروعك — من أول فكرة إلى المنتج النهائي، يتم تسليمها في الوقت وعلى الماركة." },
  service_brand: { en: "Brand identity & design", ar: "تصميم الشعار وهوية العلامة التجارية" },
  service_brand_desc: { en: "Logo Design & Brand Identity is a creative service focused on building a unique visual identity that reflects your company's vision and values. We design a professional, distinctive logo that represents your business, along with a complete visual identity system including color palettes, typography, patterns, and business cards — all designed to create a cohesive, memorable brand that stands out and builds customer trust.", ar: "خدمة تصميم الشعار وهوية العلامة التجارية تهدف إلى إنشاء هوية بصرية مميزة تعبر عن رؤية ورسالة شركتك. نقوم بتصميم شعار احترافي فريد يمثل نشاطك التجاري، مع تطوير عناصر الهوية البصرية مثل الألوان، الخطوط، الأنماط، وبطاقات العمل، لتكوين صورة متكاملة تميزك عن المنافسين وتعزز ثقة العملاء بعلامتك." },
  service_marketing: { en: "Marketing & campaigns", ar: "التسويق والحملات" },
  service_marketing_desc: { en: "Social Media Management helps you build a strong and engaging presence for your brand across platforms like Facebook, Instagram, TikTok, and LinkedIn. We create a strategic content plan, design eye-catching posts, schedule publications, engage with your audience, and analyze performance regularly — ensuring optimal results, stronger brand awareness, and increased sales.", ar: "خدمة إدارة وسائل التواصل الاجتماعي تساعدك على بناء حضور قوي وفعّال لعلامتك التجارية على مختلف المنصات مثل فيسبوك، إنستغرام، تيك توك، ولينكدإن. نقوم بإعداد خطة محتوى استراتيجية، وتصميم منشورات جذابة، وجدولة النشر، والتفاعل مع الجمهور، وتحليل الأداء بشكل دوري لضمان تحقيق أفضل النتائج وزيادة الوعي بالعلامة التجارية والمبيعات." },
  service_print: { en: "Print & production", ar: "الطباعة والإنتاج" },
  service_print_desc: { en: "High-quality printing that suits you... Signs, banners, and signs are manufactured entirely in-house using the latest materials and luxurious finishing touches. We also offer installation services, so you receive your work 100% ready, from design to execution to installation.", ar: "طباعة عالية الجودة تليق بيك.. لافتات، بانرات، ويافطات مصنوعة بالكامل داخل مصنعنا بأحدث الخامات ولمسات نهائية فاخرة. بنوفرلك كمان خدمة التركيب، عشان تستلم شغلك جاهز 100%، من التصميم للتنفيذ للتركيب" },
  service_gifts: { en: "Corporate gifts & awards", ar: "الهدايا المؤسسية والجوائز" },
  service_gifts_desc: { en: "Unique gifts that reflect your personal style... From luxurious plaques engraved with your name or company logo to adorn your office, to notebooks and pens printed with your name or brand with elegance and professionalism. We also offer a complete selection of distinctive giveaways to suit your various occasions and events. Each item is crafted with meticulous care to ensure it reaches you with a quality befitting your name. Whether it's a personal gift or a bulk corporate gift, we're with you from design to execution.", ar: "هدايا مميزة تحمل بصمتك الخاصة.. من دروع فاخرة محفورة باسمك أو شعار شركتك تزين مكتبك، إلى نوتات وأقلام مطبوع عليها اسمك أو براندك بأناقة واحترافية. كمان بنوفرلك تشكيلة متكاملة من الـ Giveaways المميزة اللي تناسب مناسباتك وفعالياتك المختلفة. كل قطعة بنشتغل عليها بعناية فائقة عشان توصلك بجودة تليق باسمك. سواء هدية شخصية أو هدايا شركات بالجملة، إحنا معاك من التصميم للتنفيذ." },
  service_dev: { en: "Websites & Online Stores", ar: "حلول البرمجة" },
  service_dev_desc: { en: "Websites & Online Stores service helps you build a professional digital presence that reflects your brand identity and drives more sales. We design modern, user-friendly websites that are fully responsive and optimized for speed and performance. Our e-commerce solutions include secure payment systems, order and inventory management, and a smooth user experience that enhances customer satisfaction and trust.", ar: "مواقع الويب والمتاجر الإلكترونية خدمة تصميم وتطوير مواقع الويب والمتاجر الإلكترونية تساعدك على إنشاء حضور رقمي احترافي يعكس هوية علامتك التجارية ويزيد من مبيعاتك. نقوم بتصميم مواقع حديثة وسهلة الاستخدام، متوافقة مع جميع الأجهزة، وسريعة الأداء. كما نوفر متاجر إلكترونية متكاملة تشمل نظام الدفع الإلكتروني، وإدارة الطلبات والمخزون، وتجربة مستخدم سلسة تضمن رضا عملائك وثقتهم." },

  // Value props
  value1_title: { en: "One team, every service", ar: "فريق واحد، كل الخدمة" },
  value1_body: { en: "Branding, marketing, print, gifts and awards — no juggling vendors.", ar: "العلامة التجارية، التسويق، الطباعة، الهدايا والجوائز — بدون تعامل مع موردين." },
  value2_title: { en: "Free shipping", ar: "شحن مجاني" },
  value2_body: { en: "On every order above the threshold — Metro / Aramex delivery nationwide.", ar: "على كل طلب فوق الحد — توصيل في جميع أنحاء البلاد." },
  value3_title: { en: "Crafted to last", ar: "مصنوع للدوام" },
  value3_body: { en: "Heavyweight metals, lacquered finishes and presentation-ready detailing.", ar: "معادن ثقيلة، لمسات نهائية مطلية وتفاصيل جاهزة للتقديم." },

  // Featured
  featured_label: { en: "Handpicked", ar: "مختارة بعناية" },
  featured_title: { en: "Featured pieces", ar: "قطع مميزة" },
  featured_viewall: { en: "View all →", ar: "عرض الكل ←" },
  featured_empty: { en: "No featured products yet — the storefront is waiting for its first items.", ar: "لا توجد منتجات مميزة بعد — المتجر في انتظار أولى منتجاته." },
  all: { en: "All", ar: "الكل" },

  // CTA
  cta_label: { en: "", ar: "" },
  cta_title: { en: "Acrylic Medals UV", ar: "ميداليات أكريليك UV" },
  cta_desc: { en: "From brand identity to custom medals and event production — we handle it all. Send a WhatsApp message and we'll quote within a day.", ar: "ميداليات أكريليك UV بجودة عالية وتصميم عصري يليق بمناسباتك المميزة. طباعة UV فائقة الدقة بألوان ثابتة وواضحة تدوم طويلاً بدون أي تلاشي. كل ميدالية بنصممها لتعكس هوية براندك وتعبّر عنك بشكل مميز. اطلبها دلوقتي وخلّي اسمك يفضل دايماً ظاهر وحاضر في كل مناسبة." },
  cta_button: { en: "Request a quote on WhatsApp", ar: "احصل على عرض سعر عبر واتساب" },

  // About page
  about_hero_label: { en: "Our story", ar: "قصتنا" },
  about_hero_title: { en: "We don't just create brands. We build partnerships that last.", ar: "نحن لا ننشئ العلامات التجارية فحسب. نبني شراكات تدوم." },
  about_hero_desc: { en: "Every project that leaves our studio carries real meaning — a brand's defining moment, a company's milestone, a team's proudest achievement. That's what we live for.", ar: "كل مشروع يغادر استوديونا يحمل معنى حقيقي — لحظة تحديد العلامة التجارية، إنجاز شركة، فخر فريق. لهذا نعيش." },
  who_title: { en: "A creative agency built on passion and precision", ar: "وكالة إبداعية مبنية على الشغف والدقة" },
  values_label: { en: "What drives us", ar: "ما يدفعنا" },
  values_title: { en: "Our values", ar: "قيمنا" },
  value_quality: { en: "Quality first", ar: "الجودة أولاً" },
  value_quality_desc: { en: "Precise design, premium materials and flawless execution — every detail matters.", ar: "تصميم دقيق، مواد فاخرة وتنفيذ مثالي — كل تفصيلة مهمة." },
  value_achievement: { en: "Celebrating achievement", ar: "الاحتفال بالإنجاز" },
  value_achievement_desc: { en: "We know our work marks real milestones. That responsibility drives us to deliver perfection.", ar: "نعرف أن عملنا ي chaired إنجازات حقيقية. هذه المسؤولية تدفعنا لتقديم الكمال." },
  value_crafted: { en: "Crafted with care", ar: "مصنوع بعناية" },
  value_crafted_desc: { en: "Each project passes through skilled hands — not just templates — ensuring character and quality.", ar: "كل مشروع يمر بأيدٍ ماهرة — ليست مجرد قوالب — لضمان الحرفية والجودة." },
  value_custom: { en: "Custom for you", ar: "مخصص لك" },
  value_custom_desc: { en: "From strategy to delivery, we tailor every project to your vision, brand and budget.", ar: "من الاستراتيجية إلى التسليم، نصمم كل مشروع وفق رؤيتك وعلامتك وميزانيتك." },

  // How we work
  how_label: { en: "How it works", ar: "كيف نعمل" },
  how_title: { en: "From idea to delivered project", ar: "من الفكرة إلى المشروع المُسلّم" },
  step1: { en: "Discovery", ar: "الاكتشاف" },
  step1_desc: { en: "We learn your goals, audience and brand story. You share your vision, budget and timeline.", ar: "نتعرف على أهدافك وجمهورك وقصة علامتك التجارية. أنت تشارك رؤيتك وميزانيتك والجدول الزمني." },
  step2: { en: "Strategy & design", ar: "الاستراتيجية والتصميم" },
  step2_desc: { en: "Our team creates concepts, mockups and a clear plan. Revisions included until you're happy.", ar: "فريقنا يبتكر المفاهيم والنماذج الأولية وخطة واضحة. التعديلات مشمولة حتى ترضى." },
  step3: { en: "Production", ar: "الإنتاج" },
  step3_desc: { en: "We print, manufacture, produce and package each piece with quality checks at every stage.", ar: "نطبع ونصنع وننتج ونغلّف كل قطعة مع فحوصات جودة في كل مرحلة." },
  step4: { en: "Delivery", ar: "التسليم" },
  step4_desc: { en: "Finished work ships to your door via Aramex or Metro — tracked nationwide. We follow up to ensure satisfaction.", ar: "العمل النهائي يُشحن إلى بابك عبر أرامكس أو مترو — بتتبع في جميع أنحاء البلاد. نتابع لضمان رضاك." },

  // CTA bottom
  cta_bottom_title: { en: "Ready to create something remarkable?", ar: "مستعد لإنشاء شيء استثنائي؟" },
  cta_bottom_desc: { en: "Whether it's a new brand identity, a custom award run or a full campaign — we'd love to hear about your project.", ar: "سواء كانت هوية علامة تجارية جديدة، دفعة جوائز مخصصة أو حملة كاملة — يسعدنا سماع عن مشروعك." },
  cta_start: { en: "Start a project", ar: "ابدأ مشروعك" },
  cta_whatsapp: { en: "Chat on WhatsApp", ar: "تحدث عبر واتساب" },

  // Contact page
  contact_label: { en: "We reply fast", ar: "نرد بسرعة" },
  contact_title: { en: "Contact Ezz Agency", ar: "تواصل مع إز أجنسي" },
  contact_desc: { en: "Questions about a project, branding, print, corporate gifts or an existing order? Reach us on WhatsApp — it's the fastest way to get help.", ar: "أسئلة حول مشروع، علامة تجارية، طباعة، هدايا مؤسسية أو طلب موجود؟ تواصل معنا عبر واتساب — إنها أسرع طريقة للحصول على المساعدة." },
  whatsapp: { en: "WhatsApp", ar: "واتساب" },
  chat_now: { en: "Chat now", ar: "تحدث الآن" },
  phone: { en: "Phone", ar: "الهاتف" },
  call_us: { en: "Call us", ar: "اتصل بنا" },
  workshop: { en: "Workshop", ar: "ورشة العمل" },
  cairo_egypt: { en: "Cairo, Egypt", ar: "القاهرة، مصر" },
  visits_by_appointment: { en: "Visits by appointment", ar: "الزيارات بموعد مسبق" },
  order_support: { en: "Order support", ar: "دعم الطلبات" },
  replies_within: { en: "Replies within 24h", ar: "رد خلال 24 ساعة" },
  email_us: { en: "Email us", ar: "أرسل لنا بريد إلكتروني" },
  bulk_title: { en: "Bulk or bespoke? Let's talk.", ar: "كميات أو مخصص؟ لنتحدث." },
  bulk_desc: { en: "Clubs, federations and companies: custom medals, coins and awards with your branding, delivered on deadline.", ar: "الأندية والاتحادات والشركات: ميداليات وعملات وجوائز مخصصة بعلامتك التجارية، تُسلّل في الموعد." },
  request_quote: { en: "Request a quote", ar: "احصل على عرض سعر" },

  // Footer
  footer_desc: { en: "A full creative & branding agency — identity, marketing, print, corporate gifts and premium awards. Your success partner at every step.", ar: "وكالة إبداعية متكاملة — الهوية، التسويق، الطباعة، الهدايا المؤسسية والجوائز الراقية. شريك نجاحك في كل خطوة." },
  services_col: { en: "Services", ar: "الخدمات" },
  brand_identity: { en: "Brand identity", ar: "الهوية البصرية" },
  support_col: { en: "Support", ar: "الدعم" },
  contact_us: { en: "Contact us", ar: "تواصل معنا" },
  track_order: { en: "Track your order", ar: "تتبع طلبك" },
  newsletter_col: { en: "Newsletter", ar: "النشرة الإخبارية" },
  newsletter_desc: { en: "New arrivals, restocks and private sales. No spam, ever.", ar: "وصل حديثاً، إعادة تعبئة ومبيعات خاصة. بدون رسوم مزعجة أبداً." },
  copyright: { en: "© {year} Ezz Agency. All rights reserved.", ar: "© {year} إز أجنسي. جميع الحقوق محفوظة." },

  // Products
  catalog_label: { en: "Catalog", ar: "الكتالوج" },
  catalog_title: { en: "Our Store", ar: "المتجر" },
  catalog_subtitle: { en: "Browse", ar: "تصفح" },
  no_products: { en: "No products found", ar: "لم يتم العثور على منتجات" },
  no_products_desc: { en: "Try a different search or category — new stock lands regularly.", ar: "جرّب بحثاً أو فئة مختلفة — وصل جديد المنتجات بانتظام." },

  // Product detail
  quality_badge: { en: "Quality-certified finish", ar: "لمسة نهائية معتمدة بالجودة" },
  delivery_badge: { en: "Tracked delivery nationwide", ar: "شحن مع تتبع في جميع أنحاء البلاد" },
  support_badge: { en: "WhatsApp support 7 days", ar: "دعم واتساب 7 أيام" },

  // Cart
  your_cart: { en: "Your cart", ar: "سلتك" },
  cart_empty: { en: "Your cart is empty", ar: "سلتك فارغة" },
  cart_empty_desc: { en: "Commemorate something worth keeping — browse the collection.", ar: "احتفظ بشيء يستحق الاحتفاظ به — تصفح المجموعة." },
  start_shopping: { en: "Start shopping", ar: "ابدأ التسوق" },
  shopping_bag: { en: "Shopping bag", ar: "حقيبة التسوق" },
  clear_cart: { en: "Clear cart", ar: "إفراغ السلة" },
  order_summary: { en: "Order summary", ar: "ملخص الطلب" },
  subtotal: { en: "Subtotal", ar: "المجموع الفرعي" },
  shipping: { en: "Shipping", ar: "الشحن" },
  free: { en: "Free", ar: "مجاني" },
  estimated_total: { en: "Estimated total", ar: "المجموع التقديري" },
  price_note: { en: "Prices are re-verified against our catalog right before you pay — if anything changed you'll see the final amount on the next step.", ar: "يتم إعادة التحقق من الأسعار ضد كتالوجنا قبل الدفع مباشرة — إذا تغير شيء ما سترى المبلغ النهائي في الخطوة التالية." },
  proceed_checkout: { en: "Proceed to checkout", ar: "إتمام الشراء" },
  continue_shopping: { en: "Continue shopping", ar: "متابعة التسوق" },

  // Checkout
  final_step: { en: "Final step", ar: "الخطوة الأخيرة" },
  checkout_title: { en: "Checkout", ar: "إتمام الشراء" },
  contact_delivery: { en: "Contact & delivery", ar: "التوصيل والتواصل" },
  whatsapp_number: { en: "WhatsApp number", ar: "رقم واتساب" },
  shipping_address: { en: "Shipping address", ar: "عنوان الشحن" },
  payment_method: { en: "Payment method", ar: "طريقة الدفع" },
  credit_card: { en: "Credit / debit card", ar: "بطاقة ائتمان / خصم" },
  cash_deposit: { en: "Cash deposit (50%)", ar: "وديعة نقدية (50%)" },
  summary: { en: "Summary", ar: "الملخص" },
  total: { en: "Total", ar: "الإجمالي" },
  place_order: { en: "Place order", ar: "تأكيد الطلب" },
  placing_order: { en: "Placing order…", ar: "جاري تأكيد الطلب…" },
  nothing_checkout: { en: "Nothing to check out", ar: "لا شيء لإتمام الشراء" },
  empty_cart_checkout: { en: "Your cart is empty — add a few medals first.", ar: "سلتك فارغة — أضف بعض الميداليات أولاً." },
  back_to_shop: { en: "Back to shop", ar: "العودة للمتجر" },
  deposit_pending: { en: "Order placed, deposit pending", ar: "تم تأكيد الطلب، الوديعة معلقة" },
  confirm_deposit: { en: "Confirm deposit on WhatsApp", ar: "تأكيد الوديعة عبر واتساب" },
  track_order_btn: { en: "Track this order", ar: "تتبع هذا الطلب" },

  // Common
  option: { en: "Option", ar: "الخيار" },
  quantity: { en: "Quantity", ar: "الكمية" },
  add_to_cart: { en: "Add to cart", ar: "أضف إلى السلة" },
  view_cart: { en: "View cart", ar: "عرض السلة" },
  added_to_cart: { en: "Added to cart", ar: "تمت الإضافة إلى السلة" },
  sold_out: { en: "Currently sold out.", ar: "نفد من المخزون." },
  in_stock: { en: "{count} in stock", ar: "{count} متوفر" },
  sale: { en: "Sale", ar: "تخفيض" },
  out_of_stock: { en: "Out of stock", ar: "نفذ من المخزون" },
  subscribe: { en: "Subscribe", ar: "اشترك" },
  sending: { en: "Sending…", ar: "جاري الإرسال…" },
  email_placeholder: { en: "you@example.com", ar: "you@example.com" },
  email_label: { en: "Email address", ar: "البريد الإلكتروني" },
  subscribe_success: { en: "You're on the list — expect good news shortly.", ar: "أنت في القائمة — توقع أخباراً جيدة قريباً." },
  subscribe_error: { en: "Something went wrong.", ar: "حدث خطأ ما." },
  prev: { en: "← Previous", ar: "→ السابق" },
  next: { en: "Next →", ar: "التالي ←" },
  newest: { en: "Newest", ar: "الأحدث" },
  price_low: { en: "Price: low to high", ar: "السعر: من الأقل إلى الأعلى" },
  price_high: { en: "Price: high to low", ar: "السعر: من الأعلى إلى الأقل" },
  category: { en: "Category", ar: "الفئة" },
  all_categories: { en: "All categories", ar: "جميع الفئات" },
  sort: { en: "Sort", ar: "ترتيب" },
  search: { en: "Search", ar: "بحث" },
  search_placeholder: { en: "e.g. championship medal…", ar: "مثال: ميدالية بطولة…" },
  lang_toggle: { en: "AR", ar: "EN" },
} as const;

export type TranslationKey = keyof typeof translations;

interface I18nContextValue {
  lang: Lang;
  t: (key: TranslationKey) => string;
  toggleLang: () => void;
}

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");

  useEffect(() => {
    const saved = localStorage.getItem(LANG_KEY) as Lang | null;
    if (saved === "ar") {
      setLang("ar");
      document.documentElement.dir = "rtl";
      document.documentElement.lang = "ar";
      document.body.classList.add("arabic-mode");
    }
  }, []);

  const toggleLang = useCallback(() => {
    setLang((prev) => {
      const next = prev === "en" ? "ar" : "en";
      localStorage.setItem(LANG_KEY, next);
      if (next === "ar") {
        document.documentElement.dir = "rtl";
        document.documentElement.lang = "ar";
        document.body.classList.add("arabic-mode");
      } else {
        document.documentElement.dir = "ltr";
        document.documentElement.lang = "en";
        document.body.classList.remove("arabic-mode");
      }
      return next;
    });
  }, []);

  const t = useCallback(
    (key: TranslationKey) => {
      return translations[key][lang];
    },
    [lang]
  );

  return (
    <I18nContext.Provider value={{ lang, t, toggleLang }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}
