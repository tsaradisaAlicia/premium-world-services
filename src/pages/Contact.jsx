
import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Contact() {
  const [language, setLanguage] = useState("FR");
  const [menuOpen, setMenuOpen] = useState(false);

  const content = {
    FR: {
      home: "Accueil",
      
      products: "Nos produits",
      services: "Nos services",
      contact: "Contact",
      quote: "Demander un devis",

      eyebrow: "CONTACTEZ-NOUS",
      title: "Parlons de vos projets commerciaux.",
      description:
        "Vous recherchez des produits agricoles de Madagascar ou souhaitez développer un partenariat commercial ? Notre équipe est à votre écoute.",

      contactLabel: "RESTONS EN CONTACT",
      contactTitle: "Nous sommes à votre disposition",
      contactText:
        "Pour toute demande d'information, de prix, d'approvisionnement ou d'exportation, n'hésitez pas à nous contacter.",

      emailLabel: "Adresse e-mail",
      emailText: "Écrivez-nous pour toute demande commerciale.",
      locationLabel: "Localisation",
      locationText: "Madagascar",

      formLabel: "ENVOYEZ-NOUS UN MESSAGE",
      formTitle: "Parlons de votre demande",
      formText:
        "Remplissez le formulaire ci-dessous. Nous pourrons ainsi mieux comprendre vos besoins.",

      fullName: "Nom complet",
      fullNamePlaceholder: "Votre nom complet",
      company: "Nom de l'entreprise",
      companyPlaceholder: "Votre entreprise (facultatif)",
      email: "Adresse e-mail",
      emailPlaceholder: "exemple@entreprise.com",
      country: "Pays",
      countryPlaceholder: "Votre pays",
      subject: "Sujet de votre demande",
      subjectPlaceholder: "Sélectionnez un sujet",
      subjectQuote: "Demande de devis",
      subjectProduct: "Informations sur les produits",
      subjectExport: "Demande d'exportation",
      subjectPartnership: "Partenariat commercial",
      subjectOther: "Autre demande",
      product: "Produit concerné",
      productPlaceholder: "Exemple : Vanille, girofle, cannelle...",
      quantity: "Quantité souhaitée",
      quantityPlaceholder: "Exemple : 500 kg, 2 tonnes...",
      message: "Votre message",
      messagePlaceholder:
        "Décrivez votre demande, vos besoins ou votre projet...",
      submit: "Envoyer ma demande",
      required: "Les champs marqués d'un * sont obligatoires.",
      privacy:
        "Vos informations seront utilisées uniquement pour répondre à votre demande.",

      ctaTitle: "Vous souhaitez travailler avec nous ?",
      ctaText:
        "Nous serions ravis d'échanger avec vous sur vos projets d'approvisionnement et d'exportation de produits malgaches.",
      ctaButton: "Découvrir nos produits",

      footerText:
        "Votre partenaire pour la commercialisation et l'exportation de produits agricoles de Madagascar.",
      quickLinks: "Navigation",
      contactUs: "Nous contacter",
      copyright: "Tous droits réservés.",
      location: "Madagascar",
    },

    EN: {
      home: "Home",
     
      products: "Our products",
      services: "Our services",
      contact: "Contact",
      quote: "Request a quote",

      eyebrow: "CONTACT US",
      title: "Let's discuss your business projects.",
      description:
        "Looking for agricultural products from Madagascar or interested in developing a business partnership? Our team is ready to hear from you.",

      contactLabel: "LET'S STAY IN TOUCH",
      contactTitle: "We are here to assist you",
      contactText:
        "For any inquiry about products, pricing, sourcing or exports, please feel free to contact us.",

      emailLabel: "Email address",
      emailText: "Contact us for any business inquiry.",
      locationLabel: "Location",
      locationText: "Madagascar",

      formLabel: "SEND US A MESSAGE",
      formTitle: "Tell us about your inquiry",
      formText:
        "Complete the form below so that we can better understand your requirements.",

      fullName: "Full name",
      fullNamePlaceholder: "Your full name",
      company: "Company name",
      companyPlaceholder: "Your company (optional)",
      email: "Email address",
      emailPlaceholder: "example@company.com",
      country: "Country",
      countryPlaceholder: "Your country",
      subject: "Subject",
      subjectPlaceholder: "Select a subject",
      subjectQuote: "Request a quotation",
      subjectProduct: "Product information",
      subjectExport: "Export inquiry",
      subjectPartnership: "Business partnership",
      subjectOther: "Other inquiry",
      product: "Product of interest",
      productPlaceholder: "Example: Vanilla, cloves, cinnamon...",
      quantity: "Required quantity",
      quantityPlaceholder: "Example: 500 kg, 2 tons...",
      message: "Your message",
      messagePlaceholder:
        "Describe your inquiry, requirements or project...",
      submit: "Send my inquiry",
      required: "Fields marked with * are required.",
      privacy:
        "Your information will only be used to respond to your inquiry.",

      ctaTitle: "Interested in working with us?",
      ctaText:
        "We would be delighted to discuss your sourcing and export projects involving Malagasy products.",
      ctaButton: "Explore our products",

      footerText:
        "Your partner for the marketing and export of agricultural products from Madagascar.",
      quickLinks: "Quick links",
      contactUs: "Contact us",
      copyright: "All rights reserved.",
      location: "Madagascar",
    },
  };

  const t = content[language];

  const navLinks = [
    { label: t.home, href: "/" },
    
    { label: t.products, href: "/products" },
    { label: t.services, href: "/services" },
    { label: t.contact, href: "/contact" },
  ];

  const [formData, setFormData] = useState({
    fullName: "",
    company: "",
    email: "",
    country: "",
    subject: "",
    product: "",
    quantity: "",
    message: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const subject = encodeURIComponent(
      `[PWS] ${formData.subject}`
    );

    const body = encodeURIComponent(
      `Nom complet : ${formData.fullName}
Entreprise : ${formData.company || "Non renseignée"}
E-mail : ${formData.email}
Pays : ${formData.country}

Sujet : ${formData.subject}
Produit concerné : ${formData.product || "Non précisé"}
Quantité souhaitée : ${formData.quantity || "Non précisée"}

Message :
${formData.message}`
    );

    window.location.href =
      `mailto:contact@premium-world-services.com?subject=${subject}&body=${body}`;
  };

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
                  link.href === "/contact"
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
                  link.href === "/contact"
                    ? "font-bold text-blue-950"
                    : "text-slate-700"
                }`}
              >
                {link.label}
              </Link>
            ))}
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

          </div>
        </section>

        {/* CONTACT INFORMATION */}
        <section className="py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">

            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-[0.25em] text-amber-600">
                {t.contactLabel}
              </p>

              <h2 className="mt-5 text-3xl font-bold text-blue-950 sm:text-4xl">
                {t.contactTitle}
              </h2>

              <div className="mt-6 h-1 w-16 bg-amber-400" />

              <p className="mt-6 leading-8 text-slate-600">
                {t.contactText}
              </p>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2">

              <article className="border border-slate-200 p-8 transition hover:border-amber-400">
                <span className="text-3xl text-amber-500">@</span>

                <h3 className="mt-5 text-lg font-bold text-blue-950">
                  {t.emailLabel}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {t.emailText}
                </p>

                <a
                  href="mailto:contact@premium-world-services.com"
                  className="mt-4 inline-block break-all text-sm font-semibold text-blue-950 transition hover:text-amber-600"
                >
                  contact@premium-world-services.com
                </a>
              </article>

              <article className="border border-slate-200 p-8 transition hover:border-amber-400">
                <span className="text-3xl text-amber-500">⌖</span>

                <h3 className="mt-5 text-lg font-bold text-blue-950">
                  {t.locationLabel}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {t.locationText}
                </p>

                <p className="mt-4 text-sm font-semibold text-blue-950">
                  Premium World Services
                </p>
              </article>

            </div>
          </div>
        </section>

        {/* CONTACT FORM */}
        <section className="bg-slate-50 py-20 sm:py-28">
          <div className="mx-auto max-w-5xl px-5 lg:px-8">

            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-bold tracking-[0.25em] text-amber-600">
                {t.formLabel}
              </p>

              <h2 className="mt-5 text-3xl font-bold text-blue-950 sm:text-4xl">
                {t.formTitle}
              </h2>

              <p className="mt-5 leading-7 text-slate-600">
                {t.formText}
              </p>

              <div className="mx-auto mt-6 h-1 w-16 bg-amber-400" />
            </div>

            <form
              onSubmit={handleSubmit}
              className="mt-12 border border-slate-200 bg-white p-6 shadow-sm sm:p-10"
            >

              <div className="grid gap-6 sm:grid-cols-2">

                {/* FULL NAME */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-blue-950">
                    {t.fullName} *
                  </label>

                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder={t.fullNamePlaceholder}
                    required
                    autoComplete="name"
                    className="w-full border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-amber-400 focus:ring-1 focus:ring-amber-400"
                  />
                </div>

                {/* COMPANY */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-blue-950">
                    {t.company}
                  </label>

                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder={t.companyPlaceholder}
                    autoComplete="organization"
                    className="w-full border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-amber-400 focus:ring-1 focus:ring-amber-400"
                  />
                </div>

                {/* EMAIL */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-blue-950">
                    {t.email} *
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder={t.emailPlaceholder}
                    required
                    autoComplete="email"
                    className="w-full border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-amber-400 focus:ring-1 focus:ring-amber-400"
                  />
                </div>

                {/* COUNTRY */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-blue-950">
                    {t.country} *
                  </label>

                  <input
                    type="text"
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    placeholder={t.countryPlaceholder}
                    required
                    autoComplete="country-name"
                    className="w-full border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-amber-400 focus:ring-1 focus:ring-amber-400"
                  />
                </div>

                {/* SUBJECT */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-blue-950">
                    {t.subject} *
                  </label>

                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full border border-slate-300 bg-white px-4 py-3 text-sm text-slate-600 outline-none transition focus:border-amber-400 focus:ring-1 focus:ring-amber-400"
                  >
                    <option value="" disabled>
                      {t.subjectPlaceholder}
                    </option>
                    <option value={t.subjectQuote}>
                      {t.subjectQuote}
                    </option>
                    <option value={t.subjectProduct}>
                      {t.subjectProduct}
                    </option>
                    <option value={t.subjectExport}>
                      {t.subjectExport}
                    </option>
                    <option value={t.subjectPartnership}>
                      {t.subjectPartnership}
                    </option>
                    <option value={t.subjectOther}>
                      {t.subjectOther}
                    </option>
                  </select>
                </div>

                {/* PRODUCT */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-blue-950">
                    {t.product}
                  </label>

                  <input
                    type="text"
                    name="product"
                    value={formData.product}
                    onChange={handleChange}
                    placeholder={t.productPlaceholder}
                    className="w-full border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-amber-400 focus:ring-1 focus:ring-amber-400"
                  />
                </div>

                {/* QUANTITY */}
                <div className="sm:col-span-2">
                  <label className="mb-2 block text-sm font-semibold text-blue-950">
                    {t.quantity}
                  </label>

                  <input
                    type="text"
                    name="quantity"
                    value={formData.quantity}
                    onChange={handleChange}
                    placeholder={t.quantityPlaceholder}
                    className="w-full border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-amber-400 focus:ring-1 focus:ring-amber-400"
                  />
                </div>

                {/* MESSAGE */}
                <div className="sm:col-span-2">
                  <label className="mb-2 block text-sm font-semibold text-blue-950">
                    {t.message} *
                  </label>

                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder={t.messagePlaceholder}
                    rows="6"
                    required
                    className="w-full resize-y border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-amber-400 focus:ring-1 focus:ring-amber-400"
                  />
                </div>

              </div>

              <p className="mt-6 text-xs leading-6 text-slate-500">
                {t.required}
              </p>

              <p className="mt-2 text-xs leading-6 text-slate-500">
                {t.privacy}
              </p>

              <button
                type="submit"
                className="mt-8 inline-flex items-center gap-3 bg-blue-950 px-8 py-4 text-sm font-bold text-white transition hover:bg-blue-800"
              >
                {t.submit}
                <span>→</span>
              </button>

            </form>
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
              to="/products"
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
