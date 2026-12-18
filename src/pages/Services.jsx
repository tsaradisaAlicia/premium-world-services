
import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Services() {
  const [language, setLanguage] = useState("FR");
  const [menuOpen, setMenuOpen] = useState(false);

  const content = {
    FR: {
      home: "Accueil",
      
      products: "Nos produits",
      services: "Nos services",
      contact: "Contact",
      quote: "Demander un devis",

      eyebrow: "NOS SERVICES",
      title: "Des solutions commerciales tournées vers les marchés internationaux.",
      description:
        "Premium World Services accompagne la commercialisation et l'exportation des produits agricoles de Madagascar vers les marchés internationaux.",

      introLabel: "NOTRE EXPERTISE",
      introTitle: "Relier les produits malgaches aux marchés du monde",
      introText:
        "Nous mettons en valeur les produits agricoles de Madagascar et développons des échanges commerciaux avec les acheteurs internationaux. Notre approche repose sur l'écoute des besoins, la communication et la confiance.",

      servicesLabel: "CE QUE NOUS PROPOSONS",
      servicesTitle: "Nos domaines d'activité",
      servicesText:
        "Nous proposons un accompagnement commercial adapté aux besoins de nos clients et partenaires.",

      service1: "Commercialisation des produits agricoles",
      service1Text:
        "Nous commercialisons des produits agricoles et des épices d'origine malgache auprès de clients nationaux et internationaux.",

      service2: "Exportation internationale",
      service2Text:
        "Nous vendons des produits d'origine malgache aux acheteurs internationaux et organisons leur expédition depuis Madagascar vers leurs destinations.",

      service3: "Approvisionnement en produits",
      service3Text:
        "Nous étudions les demandes de nos clients afin de proposer des produits, des quantités et des solutions d'approvisionnement adaptés à leurs besoins.",

      service4: "Partenariats commerciaux",
      service4Text:
        "Nous développons des relations commerciales avec les fournisseurs, producteurs et acheteurs afin de favoriser des collaborations durables.",

      processLabel: "NOTRE APPROCHE",
      processTitle: "Un accompagnement fondé sur vos besoins",
      step1: "Écoute de votre demande",
      step1Text:
        "Nous échangeons avec vous pour comprendre vos besoins, les produits recherchés et les quantités souhaitées.",
      step2: "Étude de votre demande",
      step2Text:
        "Nous examinons les possibilités d'approvisionnement et les conditions commerciales adaptées à votre demande.",
      step3: "Organisation commerciale",
      step3Text:
        "Nous convenons avec vous des modalités de vente et organisons l'expédition des produits.",
      step4: "Suivi des échanges",
      step4Text:
        "Nous assurons une communication avec nos clients tout au long de la collaboration.",

      whyLabel: "POURQUOI NOUS CHOISIR ?",
      whyTitle: "Un partenaire engagé dans les échanges internationaux",
      whyText:
        "Nous souhaitons faire connaître les richesses agricoles de Madagascar et construire des relations commerciales fondées sur la confiance et le professionnalisme.",

      commitment1: "Produits d'origine malgache",
      commitment2: "Communication transparente",
      commitment3: "Écoute des besoins des clients",
      commitment4: "Relations commerciales durables",

      ctaTitle: "Vous avez un projet d'approvisionnement ou d'exportation ?",
      ctaText:
        "Présentez-nous votre demande. Notre équipe sera heureuse d'échanger avec vous sur vos besoins en produits agricoles de Madagascar.",
      ctaButton: "Contactez-nous",

      footerText:
        "Votre partenaire pour la commercialisation et l'exportation de produits agricoles de Madagascar.",
      quickLinks: "Navigation",
      contactUs: "Nous contacter",
      location: "Madagascar",
      copyright: "Tous droits réservés.",
    },

    EN: {
      home: "Home",
      
      products: "Our products",
      services: "Our services",
      contact: "Contact",
      quote: "Request a quote",

      eyebrow: "OUR SERVICES",
      title: "Business solutions connecting Madagascar to international markets.",
      description:
        "Premium World Services supports the marketing and export of agricultural products from Madagascar to international markets.",

      introLabel: "OUR EXPERTISE",
      introTitle: "Connecting Malagasy products with global markets",
      introText:
        "We promote agricultural products from Madagascar and develop commercial exchanges with international buyers. Our approach is based on understanding customer needs, communication and trust.",

      servicesLabel: "WHAT WE OFFER",
      servicesTitle: "Our business activities",
      servicesText:
        "We provide commercial support tailored to the needs of our customers and partners.",

      service1: "Agricultural Product Marketing",
      service1Text:
        "We market agricultural products and spices of Madagascar origin to national and international customers.",

      service2: "International Export",
      service2Text:
        "We sell Madagascar products to international buyers and organize their shipment from Madagascar to their destinations.",

      service3: "Product Sourcing",
      service3Text:
        "We review customer inquiries to propose products, quantities and sourcing solutions suited to their requirements.",

      service4: "Business Partnerships",
      service4Text:
        "We develop business relationships with suppliers, producers and buyers to encourage lasting cooperation.",

      processLabel: "OUR APPROACH",
      processTitle: "Support built around your needs",
      step1: "Understanding your request",
      step1Text:
        "We discuss your requirements, the products you are looking for and the quantities you need.",
      step2: "Reviewing your inquiry",
      step2Text:
        "We examine sourcing possibilities and commercial conditions suited to your request.",
      step3: "Business arrangements",
      step3Text:
        "We agree on the sales arrangements with you and organize product shipment.",
      step4: "Following up",
      step4Text:
        "We maintain communication with our customers throughout the business relationship.",

      whyLabel: "WHY CHOOSE US?",
      whyTitle: "A partner committed to international trade",
      whyText:
        "We aim to promote Madagascar's agricultural wealth and build business relationships based on trust and professionalism.",

      commitment1: "Products of Madagascar",
      commitment2: "Transparent communication",
      commitment3: "Understanding customer needs",
      commitment4: "Long-term business relationships",

      ctaTitle: "Planning a sourcing or export project?",
      ctaText:
        "Tell us about your requirements. Our team will be pleased to discuss your needs for agricultural products from Madagascar.",
      ctaButton: "Contact us",

      footerText:
        "Your partner for the marketing and export of agricultural products from Madagascar.",
      quickLinks: "Quick links",
      contactUs: "Contact us",
      location: "Madagascar",
      copyright: "All rights reserved.",
    },
  };

  const t = content[language];

  const navLinks = [
    { label: t.home, href: "/" },
    
    { label: t.products, href: "/products" },
    { label: t.services, href: "/services" },
    { label: t.contact, href: "/contact" },
  ];

  const serviceItems = [
    {
      number: "01",
      icon: "◇",
      title: t.service1,
      description: t.service1Text,
    },
    {
      number: "02",
      icon: "↗",
      title: t.service2,
      description: t.service2Text,
    },
    {
      number: "03",
      icon: "◎",
      title: t.service3,
      description: t.service3Text,
    },
    {
      number: "04",
      icon: "✓",
      title: t.service4,
      description: t.service4Text,
    },
  ];

  const steps = [
    { number: "01", title: t.step1, description: t.step1Text },
    { number: "02", title: t.step2, description: t.step2Text },
    { number: "03", title: t.step3, description: t.step3Text },
    { number: "04", title: t.step4, description: t.step4Text },
  ];

  const commitments = [
    t.commitment1,
    t.commitment2,
    t.commitment3,
    t.commitment4,
  ];

  return (
    <div className="min-h-screen bg-white font-sans text-slate-800">

      {/* NAVIGATION */}
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">

          <Link
            to="/"
            className="flex shrink-0 items-center"
            aria-label="Premium World Services - Accueil"
          >
            <img
              src="/images/PWS.png"
              alt="Premium World Services"
              className="h-16 w-auto max-w-[240px] object-contain sm:h-20 sm:max-w-[300px] lg:h-24 lg:max-w-[340px]"
            />
          </Link>

          <nav className="hidden items-center gap-7 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={`text-sm font-medium transition hover:text-blue-900 ${
                  link.href === "/services"
                    ? "font-bold text-blue-950"
                    : "text-slate-600"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-4 lg:flex">
            <div className="flex items-center rounded border border-slate-200 p-1">
              {["FR", "EN"].map((lang) => (
                <button
                  key={lang}
                  onClick={() => setLanguage(lang)}
                  className={`px-3 py-1.5 text-xs font-bold transition ${
                    language === lang
                      ? "bg-blue-950 text-white"
                      : "text-slate-500 hover:text-blue-950"
                  }`}
                  aria-pressed={language === lang}
                >
                  {lang}
                </button>
              ))}
            </div>

            <Link
              to="/contact"
              className="bg-blue-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-800"
            >
              {t.quote}
            </Link>
          </div>

          <div className="flex items-center gap-3 lg:hidden">
            <button
              onClick={() => setLanguage(language === "FR" ? "EN" : "FR")}
              className="border border-slate-200 px-3 py-2 text-sm font-bold text-blue-950"
              aria-label="Change language"
            >
              {language === "FR" ? "EN" : "FR"}
            </button>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-2 text-2xl text-blue-950"
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? "×" : "☰"}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="border-t border-slate-200 bg-white px-5 py-4 lg:hidden">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                onClick={() => setMenuOpen(false)}
                className={`block border-b border-slate-100 py-3 text-sm font-medium transition hover:text-blue-950 ${
                  link.href === "/services"
                    ? "font-bold text-blue-950"
                    : "text-slate-700"
                }`}
              >
                {link.label}
              </Link>
            ))}

            <Link
              to="/contact"
              onClick={() => setMenuOpen(false)}
              className="mt-4 block bg-blue-950 px-4 py-3 text-center text-sm font-semibold text-white"
            >
              {t.quote}
            </Link>
          </nav>
        )}
      </header>

      <main>

        {/* HERO */}
        <section className="relative overflow-hidden bg-blue-950">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-30"
            style={{
              backgroundImage: "url('/images/export.jpg')",
            }}
          />

          <div className="relative mx-auto max-w-7xl px-5 py-24 sm:py-32 lg:px-8">
            <p className="text-xs font-bold tracking-[0.3em] text-amber-400">
              {t.eyebrow}
            </p>

            <h1 className="mt-6 max-w-4xl text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              {t.title}
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-slate-200 sm:text-lg">
              {t.description}
            </p>

            <Link
              to="/contact"
              className="mt-9 inline-flex items-center gap-3 bg-amber-400 px-7 py-4 text-sm font-bold text-blue-950 transition hover:bg-amber-300"
            >
              {t.quote}
              <span>→</span>
            </Link>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="py-20 sm:py-28">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2 lg:gap-20 lg:px-8">

            <div className="relative">
              <img
                src="/images/exportation.jpg"
                alt="Agricultural products from Madagascar"
                className="h-[350px] w-full object-cover sm:h-[460px]"
                loading="lazy"
              />

              <div className="absolute -bottom-5 -right-3 hidden border-4 border-white bg-blue-950 px-7 py-6 text-white sm:block md:-right-5">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-400">
                  Premium World
                </p>
                <p className="mt-1 text-lg font-bold">Services</p>
              </div>
            </div>

            <div className="pt-4">
              <p className="text-xs font-bold tracking-[0.25em] text-amber-600">
                {t.introLabel}
              </p>

              <h2 className="mt-5 text-3xl font-bold leading-tight text-blue-950 sm:text-4xl">
                {t.introTitle}
              </h2>

              <div className="mt-6 h-1 w-16 bg-amber-400" />

              <p className="mt-7 text-base leading-8 text-slate-600">
                {t.introText}
              </p>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section className="bg-slate-50 py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">

            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-bold tracking-[0.25em] text-amber-600">
                {t.servicesLabel}
              </p>

              <h2 className="mt-5 text-3xl font-bold text-blue-950 sm:text-4xl">
                {t.servicesTitle}
              </h2>

              <p className="mt-5 leading-7 text-slate-600">
                {t.servicesText}
              </p>

              <div className="mx-auto mt-6 h-1 w-16 bg-amber-400" />
            </div>

            <div className="mt-14 grid gap-7 sm:grid-cols-2">
              {serviceItems.map((item) => (
                <article
                  key={item.number}
                  className="group border border-slate-200 bg-white p-8 transition duration-300 hover:-translate-y-1 hover:border-amber-400 hover:shadow-xl sm:p-10"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-4xl font-light text-amber-500">
                      {item.icon}
                    </span>

                    <span className="text-xs font-bold tracking-widest text-slate-400">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="mt-8 text-xl font-bold text-blue-950">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-8 text-slate-600">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section className="py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">

            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-[0.25em] text-amber-600">
                {t.processLabel}
              </p>

              <h2 className="mt-5 text-3xl font-bold text-blue-950 sm:text-4xl">
                {t.processTitle}
              </h2>

              <div className="mt-6 h-1 w-16 bg-amber-400" />
            </div>

            <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((step) => (
                <article
                  key={step.number}
                  className="border-t-2 border-slate-200 pt-7 transition hover:border-amber-400"
                >
                  <span className="text-sm font-bold tracking-widest text-amber-600">
                    {step.number}
                  </span>

                  <h3 className="mt-5 text-lg font-bold text-blue-950">
                    {step.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-slate-600">
                    {step.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* WHY CHOOSE US */}
        <section className="bg-slate-50 py-20 sm:py-28">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2 lg:gap-20 lg:px-8">

            <div>
              <p className="text-xs font-bold tracking-[0.25em] text-amber-600">
                {t.whyLabel}
              </p>

              <h2 className="mt-5 text-3xl font-bold leading-tight text-blue-950 sm:text-4xl">
                {t.whyTitle}
              </h2>

              <div className="mt-6 h-1 w-16 bg-amber-400" />

              <p className="mt-7 leading-8 text-slate-600">
                {t.whyText}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {commitments.map((item, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 border border-slate-200 bg-white p-6"
                >
                  <span className="text-xl font-bold text-amber-500">✓</span>
                  <p className="text-sm font-semibold leading-7 text-blue-950">
                    {item}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* CTA */}
        <section className="bg-blue-950 py-20 sm:py-24">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 lg:flex-row lg:items-center lg:px-8">

            <div className="max-w-3xl">
              <p className="text-xs font-bold tracking-[0.25em] text-amber-400">
                PREMIUM WORLD SERVICES
              </p>

              <h2 className="mt-5 text-3xl font-bold leading-tight text-white sm:text-4xl">
                {t.ctaTitle}
              </h2>

              <p className="mt-5 leading-8 text-slate-300">
                {t.ctaText}
              </p>
            </div>

            <Link
              to="/contact"
              className="shrink-0 bg-amber-400 px-7 py-4 text-sm font-bold text-blue-950 transition hover:bg-amber-300"
            >
              {t.ctaButton} →
            </Link>

          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="bg-slate-950 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-3 lg:px-8">

          <div>
            <Link to="/" className="inline-block">
              <img
                src="/images/PWS.png"
                alt="Premium World Services"
                className="h-20 w-auto max-w-[280px] object-contain"
                loading="lazy"
              />
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-400">
              {t.footerText}
            </p>
          </div>

          <div>
            <h3 className="font-bold">{t.quickLinks}</h3>

            <div className="mt-5 flex flex-col items-start gap-3 text-sm text-slate-400">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="transition hover:text-amber-400"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-bold">{t.contactUs}</h3>

            <p className="mt-5 text-sm text-slate-400">
              {t.location}
            </p>

            <a
              href="mailto:contact@premium-world-services.com"
              className="mt-3 inline-block break-all text-sm text-slate-400 transition hover:text-amber-400"
            >
              contact@premium-world-services.com
            </a>
            <p className="mt-5 text-sm text-slate-400">+261 34 09 545 15</p>
          </div>

        </div>

        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between lg:px-8">
            <p>
              © {new Date().getFullYear()} Premium World Services.{" "}
              {t.copyright}
            </p>

            <p>
              {language === "FR"
                ? "Vanille & produits agricoles"
                : "Vanilla & agricultural products"}
            </p>
          </div>
        </div>
      </footer>

    </div>
  );
}
