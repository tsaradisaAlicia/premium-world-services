import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Products() {
  const [language, setLanguage] = useState("FR");
  const [selectedCategory, setSelectedCategory] = useState("vanille");
  const [lightboxImage, setLightboxImage] = useState(null);
  const [spicesOpen, setSpicesOpen] = useState(false);
  const [beansOpen, setBeansOpen] = useState(false);

  const content = {
    FR: {
      home: "Accueil",
      //about: "À propos",
      products: "Nos produits",
      services: "Nos services",
      contact: "Contact",
      quote: "Demander un devis",
      eyebrow: "PREMIUM WORLD SERVICES",
      heroTitle: "Les richesses agricoles de Madagascar",
      heroDescription:
        "Découvrez une sélection de produits agricoles de Madagascar destinée aux partenaires commerciaux et aux acheteurs internationaux.",
      heroButton: "Découvrir nos produits",
      introLabel: "NOTRE OFFRE",
      introTitle: "Des produits agricoles au service du commerce international",
      introText:
        "Premium World Services accompagne les échanges commerciaux autour des produits agricoles de Madagascar. Nous souhaitons établir des relations durables avec nos partenaires en privilégiant une communication claire, des exigences définies et un suivi adapté à chaque demande.",
      catalogLabel: "NOTRE SÉLECTION",
      catalogTitle: "Nos produits agricoles",
      catalogDescription:
        "Explorez notre sélection et contactez notre équipe pour obtenir davantage d'informations sur les produits, les disponibilités et les conditions commerciales.",
      vanilla: "Vanille de Madagascar",
      vanillaDescription:
        "Un produit emblématique de Madagascar, recherché pour son arôme caractéristique. Contactez-nous pour discuter des caractéristiques et des disponibilités.",
      vanillaTag: "Épice",
      capPeas: "Pois du Cap",
      capPeasDescription:
        "Un produit agricole destiné aux échanges commerciaux. Les disponibilités et les spécifications peuvent être étudiées selon votre demande.",
      capPeasTag: "Légumineuse",
      anis: "Anis étoilé",
      anisDescription:
        "Une sélection de produits agricoles à définir selon les besoins de nos partenaires et les disponibilités.",
      anisTag: "Produits agricoles",
      vanillaMenu: "Vanille",
      peasMenu: "Pois du Cap",
      anisMenu: "Anis étoilé",
      vanillaName14: "Vanille Grade A Gourmet",
      vanillaName16: "Vanille Grade B Gourmet",
      vanillaName18: "Vanille Grade C Gourmet",
      vanillaName20: "Vanille Rouge (Fendue et Non fendue)",
      vanillaName22: "Vanille Pompona de Madagascar",
      vanillaName24: "Vanille Cuts Extraction",
      vanillaName26: "Poudre de Vanille Premium",
      vanillaName28: "Poudre de Vanille Standard",
      vanillaName30: "Poudre de Vanille givrée",
      vanillaName32: "Caviar de Vanille",
      vanillaName34: "Pâte de Vanille pure",
      vanillaName36: "Graine de Vanille épuisée",

      vanillaQuality: "VANILLE NOIRE",
      vanillaQuality1: "VANILLE ROUGE",
      vanillaQuality2: "VANILLE NOIRE",
      vanillaQuality3: "VANILLE EXTRACTION",
      vanillaQuality4: "VANILLE POUDRE",
      vanillaQuality5: "VANILLE CAVIAR",
      vanillaQuality6: "VANILLE PÂTE",
      vanillaQuality7: "VANILLE GRAINE",
      vanillaLength14: "Longueur : +18 cm",
      vanillaLength16: "Longueur : +16 cm à 17 cm",
      vanillaLength18: "Longueur : +14 cm",
      vanillaLength20: "Longueur : +12 cm",
      vanillaLength22: "Longueur : +16 cm",

      vanillaVanillin14: "Taux de vanilline : >1.8%",
      vanillaVanillin16: "Taux de vanilline : >1.6%",
      vanillaVanillin18: "Taux de vanilline : >1.8%",
      vanillaVanillin20: "Taux de vanilline : >1.6%",
      vanillaVanillin22: "Taux de vanilline : >1.6%",
      vanillaVanillin24: "Taux de vanilline : >1.2%",

      vanillaHumidity: "Taux d’humidité : 30%",
      vanillaHumidityCuts: "Taux d’humidité : 20%",

      vanillaAspect: "Aspect : Brillant et très souple",
      vanillaAspect26: "Aspect : Vanille Rouge Fendue finement broyée",
      vanillaAspect28: "Aspect : Vanille Cuts finement broyée",
      vanillaAspect30: "Aspect : Poudre fine mais légèrement grasse ou veloutée, car elle contient les huiles essentielles naturelles et le caviar de la gousse",
      
      details: "Demander des informations",
      commitmentsLabel: "NOTRE APPROCHE",
      commitmentsTitle: "Un partenaire attentif à vos besoins",
      quality: "Exigences définies",
      qualityDescription:
        "Nous accordons de l'importance aux caractéristiques et aux spécifications convenues pour chaque demande.",
      communication: "Communication claire",
      communicationDescription:
        "Nous privilégions des échanges professionnels et transparents avec nos partenaires commerciaux.",
      partnership: "Institutionnel et rassurant",
      partnershipDescription:
        "Nous bâtissons des partenariats commerciaux pérennes, fondés sur la confiance mutuelle et une coordination exemplaire.",
      ctaTitle: "Vous recherchez des produits agricoles de Madagascar ?",
      ctaDescription:
        "Présentez-nous votre besoin. Notre équipe pourra étudier votre demande et échanger avec vous sur les possibilités commerciales.",
      ctaButton: "Contactez-nous",
      footerDescription:
        "Votre partenaire pour la commercialisation et l'exportation de produits agricoles de Madagascar.",
      navigation: "Navigation",
      contactUs: "Nous contacter",
      location: "Madagascar",
      copyright: "Tous droits réservés.",
      footerProducts: "Vanille et produits agricoles",

      cinnamonMenu: "Cannelle",

      cinnamonTitle: "Cannelle",
      cinnamonSubtitle: "ÉPICE — CANNELLE",
      cinnamonDescription:
        "La cannelle est une épice aromatique appréciée pour son parfum caractéristique. Premium World Services la présente dans sa sélection de produits agricoles de Madagascar destinée aux partenaires commerciaux et aux acheteurs internationaux.",
      cinnamonDescription2:
        "Elle peut être utilisée dans différentes préparations culinaires, pâtisseries et boissons. Les caractéristiques recherchées peuvent être définies selon les besoins de chaque acheteur.",
      cinnamonDescription3:
        "Pour connaître les disponibilités, les spécifications, le conditionnement et les conditions commerciales, nous vous invitons à contacter notre équipe.",
      cinnamonGallery: "Galerie photos",
      cinnamonInformation: "Informations sur notre cannelle",
      cinnamonCategory: "Épice",
      cinnamonAppearance: "Écorce aromatique séchée",
      cinnamonUses: "Préparations culinaires, pâtisseries et boissons",
      cinnamonPackaging: "À confirmer selon la demande",

      
      cloveMenu: "Girofle",
      cloveTitle: "Girofle de Madagascar",
      cloveSubtitle: "ÉPICE — GIROFLE",
      cloveDescription:
        "Le girofle est une épice aromatique reconnue pour son parfum intense et caractéristique. Premium World Services le présente dans sa sélection de produits agricoles de Madagascar destinée aux partenaires commerciaux et aux acheteurs internationaux.",
      cloveDescription2:
        "Il peut être utilisé dans différentes préparations culinaires et boissons pour apporter une note aromatique distinctive. Les caractéristiques recherchées peuvent être définies selon les besoins de chaque acheteur.",
      cloveDescription3:
        "Pour connaître les disponibilités, les spécifications, le conditionnement et les conditions commerciales, nous vous invitons à contacter notre équipe.",
      cloveGallery: "Galerie photos",
      cloveInformation: "Informations sur notre girofle",
      cloveCategory: "Épice",
      cloveAppearance: "Boutons floraux séchés",
      cloveUses: "Préparations culinaires et boissons",
      clovePackaging: "À confirmer selon la demande",
    },
    EN: {
      home: "Home",
      //about: "About us",
      products: "Our products",
      services: "Our services",
      contact: "Contact",
      quote: "Request a quote",
      eyebrow: "PREMIUM WORLD SERVICES",
      heroTitle: "Discover Madagascar's agricultural richness",
      heroDescription:
        "Explore a selection of agricultural products from Madagascar for business partners and international buyers.",
      heroButton: "Explore our products",
      introLabel: "OUR OFFERING",
      introTitle: "Agricultural products for international trade",
      introText:
        "Premium World Services supports commercial exchanges involving agricultural products from Madagascar. We aim to build lasting relationships with our partners through clear communication, defined requirements and appropriate follow-up for each enquiry.",
      catalogLabel: "OUR SELECTION",
      catalogTitle: "Our agricultural products",
      catalogDescription:
        "Explore our selection and contact our team for more information about products, availability and commercial terms.",
      vanilla: "Madagascar Vanilla",
      vanillaDescription:
        "An iconic product from Madagascar, valued for its distinctive aroma. Contact us to discuss product specifications and availability.",
      vanillaTag: "Spice",
      capPeas: "Cape Peas",
      capPeasDescription:
        "An agricultural product intended for commercial trade. Availability and specifications can be discussed according to your requirements.",
      capPeasTag: "Legume",
      anis: "Star Anise",
      anisDescription:
        "A selection of agricultural products to be defined according to our partners' needs and availability.",
      anisTag: "Agricultural Products",
      vanillaMenu: "Vanilla",
      peasMenu: "Cape Peas",
      anisMenu: "Star Anise",
      vanillaName14: "Vanilla Grade A Gourmet",
      vanillaName16: "Vanilla Grade B Gourmet",
      vanillaName18: "Vanilla Grade C Gourmet",
      vanillaName20: "Red Vanilla (Split and Unsplit)",
      vanillaName22: "Madagascar Pompona Vanilla",
      vanillaName24: "Vanilla Cuts for Extraction",
      vanillaName26: "Premium Vanilla Powder",
      vanillaName28: "Standard Vanilla Powder",
      vanillaName30: "Frosted Vanilla Powder",
      vanillaName32: "Vanilla Caviar",
      vanillaName34: "Pure Vanilla Paste",
      vanillaName36: "Vanilla Seeds",

      vanillaQuality: "BLACK VANILLA",
      vanillaQuality1: "RED VANILLA",
      vanillaQuality2: "BLACK VANILLA",
      vanillaQuality3: "VANILLA FOR EXTRACTION",
      vanillaQuality4: "VANILLA POWDER",
      vanillaQuality5: "VANILLA CAVIAR",
      vanillaQuality6: "VANILLA PASTE",
      vanillaQuality7: "VANILLA SEEDS",

      vanillaLength14: "Length: +18 cm",
      vanillaLength16: "Length: +16 cm to 17 cm",
      vanillaLength18: "Length: +14 cm",
      vanillaLength20: "Length: +12 cm",
      vanillaLength22: "Length: +16 cm",
        

      vanillaVanillin14: "Vanillin content: >1.8%",
      vanillaVanillin16: "Vanillin content: >1.6%",
      vanillaVanillin18: "Vanillin content: >1.6%",
      vanillaVanillin20: "Vanillin content: >1.6%",
      vanillaVanillin22: "Vanillin content: >1.6%",
      vanillaVanillin24: "Vanillin content: >1.2%",

      vanillaHumidity: "Moisture content: 30%",
      vanillaHumidityCuts: "Moisture content: 20%",
      
      vanillaAspect: "Appearance: Shiny and very flexible",
      vanillaAspect26: "Appearance: Finely ground Split Red Vanilla",
      vanillaAspect28: "Appearance: Finely ground Vanilla Cuts",
      vanillaAspect30: "Appearance: Fine powder but slightly greasy or velvety, as it contains the natural essential oils and caviar of the pod",     
     
      details: "Request information",
      commitmentsLabel: "OUR APPROACH",
      commitmentsTitle: "A partner focused on your needs",
      quality: "Defined Requirements",
      qualityDescription:
        "We pay attention to the product characteristics and specifications agreed for each enquiry.",
      communication: "Clear Communication",
      communicationDescription:
        "We value professional and transparent exchanges with our business partners.",
      partnership: "Institutional and reassuring",
      partnershipDescription:
        "We build sustainable business partnerships based on mutual trust and seamless coordination",
      ctaTitle: "Looking for agricultural products from Madagascar?",
      ctaDescription:
        "Tell us about your requirements. Our team can review your enquiry and discuss potential business opportunities with you.",
      ctaButton: "Contact us",
      footerDescription:
        "Your partner for the marketing and export of agricultural products from Madagascar.",
      navigation: "Navigation",
      contactUs: "Contact us",
      location: "Madagascar",
      copyright: "All rights reserved.",
      footerProducts: "Vanilla and agricultural products",

      cinnamonMenu: "Cinnamon",

      cinnamonTitle: "Cinnamon",
      cinnamonSubtitle: "SPICE — CINNAMON",
      cinnamonDescription:
        "Cinnamon is an aromatic spice valued for its distinctive fragrance. Premium World Services presents it as part of its selection of agricultural products from Madagascar for business partners and international buyers.",
      cinnamonDescription2:
        "It can be used in various culinary preparations, pastries and beverages. Desired product characteristics can be defined according to each buyer's requirements.",
      cinnamonDescription3:
        "For information about availability, specifications, packaging and commercial terms, please contact our team.",
      cinnamonGallery: "Photo gallery",
      cinnamonInformation: "About our cinnamon",
      cinnamonCategory: "Spice",
      cinnamonAppearance: "Dried aromatic bark",
      cinnamonUses: "Culinary preparations, pastries and beverages",
      cinnamonPackaging: "To be confirmed according to the enquiry",

            
      cloveMenu: "Cloves",
      cloveTitle: "Madagascar Cloves",
      cloveSubtitle: "SPICE — CLOVES",
      cloveDescription:
        "Cloves are an aromatic spice known for their intense and distinctive fragrance. Premium World Services presents them as part of its selection of agricultural products from Madagascar for business partners and international buyers.",
      cloveDescription2:
        "They can be used in various culinary preparations and beverages to provide a distinctive aromatic note. Desired product characteristics can be defined according to each buyer's requirements.",
      cloveDescription3:
        "For information about availability, specifications, packaging and commercial terms, please contact our team.",
      cloveGallery: "Photo gallery",
      cloveInformation: "About our cloves",
      cloveCategory: "Spice",
      cloveAppearance: "Dried flower buds",
      cloveUses: "Culinary preparations and beverages",
      clovePackaging: "To be confirmed according to the enquiry",
    },
  };

  const t = content[language];

  const products = [
    {
      id: "vanille-14",
      categoryId: "vanille",
      name: t.vanillaName14,
      category: t.vanillaQuality,
      description: [
        t.vanillaLength14,
        t.vanillaVanillin14,
        t.vanillaHumidity,
        t.vanillaAspect,
      ],
      image: "/images/vanille_noir.png",
    },
    {
      id: "vanille-16",
      categoryId: "vanille",
      name: t.vanillaName16,
      category: t.vanillaQuality,
      description: [
        t.vanillaLength16,
        t.vanillaVanillin16,
        t.vanillaHumidity,
        t.vanillaAspect,
      ],
      image: "/images/vanille_noir.png",
    },
    {
      id: "vanille-18",
      categoryId: "vanille",
      name: t.vanillaName18,
      category: t.vanillaQuality,
      description: [
        t.vanillaLength18,
        t.vanillaVanillin18,
        t.vanillaHumidity,
        t.vanillaAspect,
      ],
      image: "/images/vanille_noir.png",
    },
    {
        id: "vanille-20",
        categoryId: "vanille",
        name: t.vanillaName20,
        category: t.vanillaQuality1,
        description: [
            t.vanillaLength20,
            t.vanillaVanillin20,
            t.vanillaHumidity,
            t.vanillaAspect,
        ],
        image: "/images/vanille_rouge.png",
    },
    {
        id: "vanille-22",
        categoryId: "vanille",
        name: t.vanillaName22,
        category: t.vanillaQuality2,
        description: [
            t.vanillaLength22,
            t.vanillaVanillin22,
            t.vanillaHumidity,
            t.vanillaAspect,
        ],
        image: "/images/pompona.png",
    },
    {
        id: "vanille-24",
        categoryId: "vanille",
        name: t.vanillaName24,
        category: t.vanillaQuality3,
        description: [
            t.vanillaLength24,
            t.vanillaVanillin24,
            t.vanillaHumidityCuts,
            t.vanillaAspect,
        ],
        image: "/images/cuts-extraction.jpg",
    },
    {
        id: "vanille-26",
        categoryId: "vanille",
        name: t.vanillaName26,
        category: t.vanillaQuality4,
        description: [
            t.vanillaLength26,
            t.vanillaVanillin26,
            t.vanillaAspect26,
        ],
        image: "/images/poudre.png",
    },
    {
        id: "vanille-28",
        categoryId: "vanille",
        name: t.vanillaName28,
        category: t.vanillaQuality4,
        description: [
            t.vanillaLength28,
            t.vanillaVanillin28,
            t.vanillaAspect28,
        ],
        image: "/images/poudre.png",
    },
    {
        id: "vanille-30",
        categoryId: "vanille",
        name: t.vanillaName30,
        category: t.vanillaQuality4,
        description: [
            t.vanillaLength30,
            t.vanillaVanillin30,
            t.vanillaAspect30,
        ],
        image: "/images/poudre.png",
    },
    {
        id: "vanille-32",
        categoryId: "vanille",
        name: t.vanillaName32,
        category: t.vanillaQuality5,
        description: [
            t.vanillaLength32,
            t.vanillaVanillin32,
            t.vanillaAspect32,
        ],
        image: "/images/caviar.png",
    },
     {
        id: "vanille-34",
        categoryId: "vanille",
        name: t.vanillaName34,
        category: t.vanillaQuality6,
        description: [
            t.vanillaLength34,
            t.vanillaVanillin34,
            t.vanillaAspect34,
        ],
        image: "/images/pate.png",
    },
    {
        id: "vanille-36",
        categoryId: "vanille",
        name: t.vanillaName36,
        category: t.vanillaQuality7,
        description: [
            t.vanillaLength36,
            t.vanillaVanillin36,
            t.vanillaAspect36,
        ],
        image: "/images/graine.jpg",
    },
    
    {
      id: "02",
      categoryId: "pois-cap",
      name: t.capPeas,
      category: t.capPeasTag,
      description: [t.capPeasDescription],
      image:
        "/images/pois-cap.jpg",
    },
    {
      id: "03",
      categoryId: "anis",
      name: t.anis,
      category: t.anisTag,
      description: [t.anisDescription],
      image:
        "/images/anis-etoile3.jpg",
    },
  ];

  const commitments = [
    {
      number: "01",
      icon: "✦",
      title: t.quality,
      description: t.qualityDescription,
    },
    {
      number: "02",
      icon: "◇",
      title: t.communication,
      description: t.communicationDescription,
    },
    {
      number: "03",
      icon: "◎",
      title: t.partnership,
      description: t.partnershipDescription,
    },
  ];

  // Remplacez cette adresse par l'adresse e-mail officielle de l'entreprise.
  const email = "contact@premium-world-services.com";

  // Les épices sont regroupées dans un sous-menu afin de garder une navigation claire.
  const menus = [
    { id: "vanille", label: t.vanillaMenu },
    { id: "pois-cap", label: t.peasMenu },
    { id: "mais", label: language === "FR" ? "Maïs" : "Maize" },
  ];

  const spiceMenus = [
    { id: "anis", label: t.anisMenu },
    { id: "cannelle", label: t.cinnamonMenu },
    { id: "girofle", label: t.cloveMenu },
    { id: "gingembre", label: language === "FR" ? "Gingembre" : "Ginger" },
    { id: "curcuma", label: language === "FR" ? "Curcuma" : "Turmeric" },
    { id: "poivre-noir", label: language === "FR" ? "Poivre noir" : "Black pepper" },
    { id: "poivre-blanc", label: language === "FR" ? "Poivre blanc" : "White pepper" },
    { id: "coriandre", label: language === "FR" ? "Coriandre" : "Coriander" },
    { id: "muscade", label: language === "FR" ? "Noix de muscade" : "Nutmeg" },
    { id: "piments", label: language === "FR" ? "Piments" : "Chili peppers" },
  ];

  const beanMenus = [
    { id: "haricots-blancs", label: language === "FR" ? "Haricots blancs" : "White beans" },
    { id: "haricots-rouges", label: language === "FR" ? "Haricots rouges" : "Red beans" },
    { id: "cornille", label: language === "FR" ? "Cornille" : "Cowpeas (Black-eyed peas)" },
  ];

  // Fiches réutilisables pour les nouvelles épices.
  // Les images suivent la convention /images/<nom-du-produit>.jpg.
  const additionalSpices = {
    gingembre: {
      title: language === "FR" ? "Gingembre de Madagascar" : "Madagascar Ginger",
      subtitle: language === "FR" ? "ÉPICE — GINGEMBRE" : "SPICE — GINGER",
      image: "/images/gingembre.jpg",
      description: language === "FR"
        ? [
            "Le gingembre est un rhizome aromatique apprécié pour sa saveur chaude et légèrement piquante. Premium World Services le présente dans sa sélection de produits agricoles de Madagascar destinée aux partenaires commerciaux et aux acheteurs internationaux.",
            "Il peut être utilisé frais, séché ou moulu dans différentes préparations culinaires et boissons. La présentation et les caractéristiques recherchées peuvent être définies selon les besoins de chaque acheteur.",
            "Pour connaître les disponibilités, les spécifications, le conditionnement et les conditions commerciales, nous vous invitons à contacter notre équipe."
          ]
        : [
            "Ginger is an aromatic rhizome valued for its warm, slightly pungent flavour. Premium World Services presents it as part of its selection of agricultural products from Madagascar for business partners and international buyers.",
            "It can be used fresh, dried or ground in various culinary preparations and beverages. Product presentation and desired characteristics can be defined according to each buyer's requirements.",
            "For information about availability, specifications, packaging and commercial terms, please contact our team."
          ],
      appearance: language === "FR" ? "Rhizome frais ou séché" : "Fresh or dried rhizome",
      uses: language === "FR" ? "Préparations culinaires et boissons" : "Culinary preparations and beverages",
    },
    curcuma: {
      title: language === "FR" ? "Curcuma de Madagascar" : "Madagascar Turmeric",
      subtitle: language === "FR" ? "ÉPICE — CURCUMA" : "SPICE — TURMERIC",
      image: "/images/curcuma.jpg",
      description: language === "FR"
        ? [
            "Le curcuma est un rhizome connu pour sa couleur jaune-orangée et son arôme caractéristique. Premium World Services le présente dans sa sélection de produits agricoles de Madagascar destinée aux partenaires commerciaux et aux acheteurs internationaux.",
            "Il est notamment proposé sous forme de rhizome séché ou de poudre et peut être utilisé dans diverses préparations culinaires. Les spécifications peuvent être étudiées selon les besoins de chaque acheteur.",
            "Pour connaître les disponibilités, les spécifications, le conditionnement et les conditions commerciales, veuillez contacter notre équipe."
          ]
        : [
            "Turmeric is a rhizome known for its yellow-orange colour and characteristic aroma. Premium World Services presents it as part of its selection of agricultural products from Madagascar for business partners and international buyers.",
            "It can be supplied as a dried rhizome or powder and used in various culinary preparations. Specifications can be discussed according to each buyer's requirements.",
            "For information about availability, specifications, packaging and commercial terms, please contact our team."
          ],
      appearance: language === "FR" ? "Rhizome séché ou poudre jaune-orangée" : "Dried rhizome or yellow-orange powder",
      uses: language === "FR" ? "Cuisine, mélanges d’épices et assaisonnements" : "Cooking, spice blends and seasonings",
    },
    "poivre-noir": {
      title: language === "FR" ? "Poivre noir de Madagascar" : "Madagascar Black Pepper",
      subtitle: language === "FR" ? "ÉPICE — POIVRE NOIR" : "SPICE — BLACK PEPPER",
      image: "/images/poivre-noir.jpg",
      description: language === "FR"
        ? [
            "Le poivre noir est une épice obtenue à partir de baies séchées du poivrier. Il est apprécié pour son arôme prononcé et sa saveur piquante.",
            "Il peut être proposé en grains ou moulu pour différentes utilisations culinaires. Les caractéristiques et le conditionnement peuvent être définis selon les besoins de chaque acheteur.",
            "Pour connaître les disponibilités et les conditions commerciales, nous vous invitons à contacter notre équipe."
          ]
        : [
            "Black pepper is a spice obtained from dried peppercorns. It is valued for its pronounced aroma and pungent flavour.",
            "It can be supplied whole or ground for various culinary uses. Product characteristics and packaging can be defined according to each buyer's requirements.",
            "For information about availability and commercial terms, please contact our team."
          ],
      appearance: language === "FR" ? "Baies séchées, entières ou moulues" : "Dried peppercorns, whole or ground",
      uses: language === "FR" ? "Assaisonnement et préparations culinaires" : "Seasoning and culinary preparations",
    },
    "poivre-blanc": {
      title: language === "FR" ? "Poivre blanc de Madagascar" : "Madagascar White Pepper",
      subtitle: language === "FR" ? "ÉPICE — POIVRE BLANC" : "SPICE — WHITE PEPPER",
      image: "/images/poivre-blanc.jpg",
      description: language === "FR"
        ? [
            "Le poivre blanc est obtenu à partir de baies de poivrier dont l’enveloppe extérieure a été retirée après traitement. Il est apprécié pour son arôme et sa saveur piquante.",
            "Il peut être commercialisé en grains ou moulu et utilisé dans différentes préparations culinaires. Les spécifications et le conditionnement sont à définir selon la demande.",
            "Pour connaître les disponibilités et les conditions commerciales, veuillez contacter notre équipe."
          ]
        : [
            "White pepper is obtained from pepper berries whose outer skin has been removed after processing. It is valued for its aroma and pungent flavour.",
            "It can be supplied whole or ground and used in various culinary preparations. Specifications and packaging are to be defined according to the enquiry.",
            "For information about availability and commercial terms, please contact our team."
          ],
      appearance: language === "FR" ? "Baies séchées claires, entières ou moulues" : "Light-coloured dried peppercorns, whole or ground",
      uses: language === "FR" ? "Sauces, assaisonnements et préparations culinaires" : "Sauces, seasoning and culinary preparations",
    },
    coriandre: {
      title: language === "FR" ? "Coriandre de Madagascar" : "Madagascar Coriander",
      subtitle: language === "FR" ? "ÉPICE — CORIANDRE" : "SPICE — CORIANDER",
      image: "/images/coriandre.jpg",
      description: language === "FR"
        ? [
            "La coriandre est une plante aromatique dont les feuilles et les graines sont utilisées en cuisine. Ses graines séchées sont appréciées pour leur parfum doux et légèrement épicé.",
            "Les graines peuvent être proposées entières ou moulues pour différents usages culinaires et mélanges d’épices. La présentation souhaitée peut être définie selon la demande.",
            "Pour connaître les disponibilités, les spécifications et le conditionnement, contactez notre équipe."
          ]
        : [
            "Coriander is an aromatic plant whose leaves and seeds are used in cooking. Its dried seeds are valued for their mild, slightly spicy aroma.",
            "The seeds can be supplied whole or ground for culinary uses and spice blends. The desired presentation can be defined according to the enquiry.",
            "For information about availability, specifications and packaging, please contact our team."
          ],
      appearance: language === "FR" ? "Graines séchées, entières ou moulues" : "Dried seeds, whole or ground",
      uses: language === "FR" ? "Préparations culinaires et mélanges d’épices" : "Culinary preparations and spice blends",
    },
    muscade: {
      title: language === "FR" ? "Noix de muscade de Madagascar" : "Madagascar Nutmeg",
      subtitle: language === "FR" ? "ÉPICE — NOIX DE MUSCADE" : "SPICE — NUTMEG",
      image: "/images/noix-muscade.jpg",
      description: language === "FR"
        ? [
            "La noix de muscade est une épice aromatique issue du fruit du muscadier. Elle est appréciée pour son parfum chaud et caractéristique.",
            "Elle peut être proposée entière ou moulue et utilisée dans des préparations culinaires, pâtisseries et boissons. Les caractéristiques et le conditionnement peuvent être étudiés selon la demande.",
            "Pour connaître les disponibilités et les conditions commerciales, nous vous invitons à contacter notre équipe."
          ]
        : [
            "Nutmeg is an aromatic spice obtained from the fruit of the nutmeg tree. It is valued for its warm, distinctive fragrance.",
            "It can be supplied whole or ground and used in culinary preparations, baking and beverages. Product characteristics and packaging can be discussed according to the enquiry.",
            "For information about availability and commercial terms, please contact our team."
          ],
      appearance: language === "FR" ? "Graine séchée, entière ou moulue" : "Dried seed, whole or ground",
      uses: language === "FR" ? "Cuisine, pâtisserie et boissons" : "Cooking, baking and beverages",
    },
    piments: {
      title: language === "FR" ? "Piments de Madagascar" : "Madagascar Chili Peppers",
      subtitle: language === "FR" ? "ÉPICE — PIMENTS" : "SPICE — CHILI PEPPERS",
      image: "/images/piments.jpg",
      description: language === "FR"
        ? [
            "Les piments sont des fruits de plantes du genre Capsicum, appréciés pour leur saveur relevée et leur intensité variable.",
            "Ils peuvent être présentés frais, séchés ou moulus selon les besoins. La variété, le niveau de piquant, les spécifications et le conditionnement sont à confirmer avec l’acheteur.",
            "Pour connaître les disponibilités et les conditions commerciales, veuillez contacter notre équipe."
          ]
        : [
            "Chili peppers are fruits of plants in the Capsicum genus, valued for their heat and varying levels of pungency.",
            "They can be supplied fresh, dried or ground according to requirements. Variety, heat level, specifications and packaging are to be confirmed with the buyer.",
            "For information about availability and commercial terms, please contact our team."
          ],
      appearance: language === "FR" ? "Fruits frais, séchés ou moulus" : "Fresh, dried or ground fruits",
      uses: language === "FR" ? "Assaisonnement, sauces et préparations culinaires" : "Seasoning, sauces and culinary preparations",
    },
  };

  const additionalBeans = {
    "haricots-blancs": {
      title: language === "FR" ? "Haricots blancs secs" : "Dried White Beans",
      subtitle: language === "FR" ? "LÉGUMINEUSE — HARICOTS BLANCS" : "LEGUME — WHITE BEANS",
      image: "/images/haricots-blancs.jpg",
      description: language === "FR"
        ? [
            "Les haricots blancs secs sont des légumineuses appréciées pour leur texture et leur polyvalence en cuisine. Ils entrent dans la préparation de nombreux plats et peuvent être proposés aux acheteurs selon les caractéristiques recherchées.",
            "La qualité, le calibre, le taux d’humidité, le tri et le conditionnement peuvent être précisés selon les exigences de chaque commande.",
            "Pour connaître les disponibilités, les spécifications et les conditions commerciales, veuillez contacter notre équipe."
          ]
        : [
            "Dried white beans are legumes valued for their texture and versatility in cooking. They are used in many dishes and can be offered to buyers according to their requested specifications.",
            "Quality, size, moisture level, sorting and packaging can be specified according to each order's requirements.",
            "For information about availability, specifications and commercial terms, please contact our team."
          ],
      appearance: language === "FR" ? "Graines sèches de couleur blanche ou crème" : "Dried white or cream-coloured seeds",
      uses: language === "FR" ? "Soupes, ragoûts et plats cuisinés" : "Soups, stews and cooked dishes",
    },
    "haricots-rouges": {
      title: language === "FR" ? "Haricots rouges secs" : "Dried Red Beans",
      subtitle: language === "FR" ? "LÉGUMINEUSE — HARICOTS ROUGES" : "LEGUME — RED BEANS",
      image: "/images/haricots-rouges.jpg",
      description: language === "FR"
        ? [
            "Les haricots rouges secs sont des légumineuses reconnues pour leur couleur caractéristique et leur utilisation dans de nombreuses recettes. Ils constituent un produit destiné aux marchés alimentaires et aux échanges commerciaux.",
            "Le calibre, l’aspect, le tri, le taux d’humidité et le conditionnement peuvent être définis selon les besoins de l’acheteur.",
            "Pour connaître les disponibilités et les conditions commerciales, nous vous invitons à contacter notre équipe."
          ]
        : [
            "Dried red beans are legumes recognised for their distinctive colour and use in many recipes. They are a food product suitable for commercial markets and trade.",
            "Size, appearance, sorting, moisture level and packaging can be defined according to the buyer's requirements.",
            "For information about availability and commercial terms, please contact our team."
          ],
      appearance: language === "FR" ? "Graines sèches rouges" : "Dried red seeds",
      uses: language === "FR" ? "Plats mijotés, salades et préparations culinaires" : "Stews, salads and culinary preparations",
    },
    "cornille": {
      title: language === "FR" ? "Cornille sec" : "Dried Cowpeas (Black-eyed Peas)",
      subtitle: language === "FR" ? "LÉGUMINEUSE — CORNILLE" : "LEGUME — COWPEAS",
      image: "/images/cornille.jpg",
      description: language === "FR"
        ? [
            "Le cornille, également connu sous le nom de niébé ou de haricot à œil noir, est une légumineuse appréciée dans de nombreuses préparations culinaires. Il fait partie des produits agricoles pouvant être proposés aux acheteurs et partenaires commerciaux.",
            "La qualité, le calibre, le tri, le taux d’humidité et le conditionnement peuvent être précisés selon les exigences de chaque commande.",
            "Pour connaître les disponibilités, les spécifications et les conditions commerciales, veuillez contacter notre équipe."
          ]
        : [
            "Cowpeas, also known as black-eyed peas, are legumes used in a variety of culinary preparations. They are among the agricultural products that can be offered to buyers and business partners.",
            "Quality, size, sorting, moisture level and packaging can be specified according to each order's requirements.",
            "For information about availability, specifications and commercial terms, please contact our team."
          ],
      appearance: language === "FR" ? "Graines sèches généralement crème avec un œil noir" : "Dried seeds, usually cream-coloured with a black eye",
      uses: language === "FR" ? "Ragoûts, soupes, salades et plats traditionnels" : "Stews, soups, salads and traditional dishes",
    },
  };

  const additionalMaize = {
    title: language === "FR" ? "Maïs de Madagascar" : "Madagascar Maize",
    subtitle: language === "FR" ? "CÉRÉALE — MAÏS" : "CEREAL — MAIZE",
    image: "/images/mais.jpg",
    description: language === "FR"
      ? [
          "Le maïs est une céréale largement utilisée dans l’alimentation humaine et animale. Il fait partie des produits agricoles pouvant être proposés par Premium World Services aux acheteurs et partenaires commerciaux.",
          "Les grains peuvent être destinés à différents usages selon leur qualité, leur variété, leur taux d’humidité et les exigences de l’acheteur. Le tri, le calibre et le conditionnement peuvent être définis selon chaque commande.",
          "Pour connaître les disponibilités, les spécifications, les volumes et les conditions commerciales, veuillez contacter notre équipe."
        ]
      : [
          "Maize, also known as corn, is a cereal widely used for human and animal consumption. It is among the agricultural products that Premium World Services can offer to buyers and business partners.",
          "The kernels may be intended for different uses depending on their quality, variety, moisture level and the buyer’s requirements. Sorting, size and packaging can be defined for each order.",
          "For information about availability, specifications, volumes and commercial terms, please contact our team."
        ],
    appearance: language === "FR" ? "Grains de maïs secs, de couleur variable selon la variété" : "Dried maize kernels, with colour varying by variety",
    uses: language === "FR" ? "Alimentation humaine et animale, farines et préparations culinaires" : "Human and animal food, flour and culinary preparations",
  };

  const selectedBean = additionalBeans[selectedCategory];
  const selectedMaize = selectedCategory === "mais" ? additionalMaize : null;
  const selectedSpice = additionalSpices[selectedCategory];

  const selectedProducts = products.filter(
    (product) => product.categoryId === selectedCategory
  );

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
            <Link
              to="/"
              className="text-sm font-medium text-slate-600 transition hover:text-blue-900"
            >
              {t.home}
            </Link>
 {/* }           <Link
              to="/about"
              className="text-sm font-medium text-slate-600 transition hover:text-blue-900"
            >
              {t.about}
            </Link>
*/}
            <Link
              to="/products"
              className="border-b-2 border-amber-400 py-2 text-sm font-bold text-blue-950"
            >
              {t.products}
            </Link>
            <a
              href="/services"
              className="text-sm font-medium text-slate-600 transition hover:text-blue-900"
            >
              {t.services}
            </a>
            <a
              href={`mailto:${email}`}
              className="text-sm font-medium text-slate-600 transition hover:text-blue-900"
            >
              {t.contact}
            </a>
          </nav>

          <div className="hidden items-center gap-4 lg:flex">
            <div className="flex items-center rounded border border-slate-200 p-1">
              {["FR", "EN"].map((lang) => (
                <button
                  key={lang}
                  type="button"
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
            <a
              href={`mailto:${email}?subject=${encodeURIComponent(
                language === "FR"
                  ? "Demande de renseignements sur vos produits"
                  : "Product enquiry"
              )}`}
              className="bg-blue-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-800"
            >
              {t.quote}
            </a>
          </div>

          <div className="flex items-center gap-3 lg:hidden">
            <button
              type="button"
              onClick={() => setLanguage(language === "FR" ? "EN" : "FR")}
              className="border border-slate-200 px-3 py-2 text-sm font-bold text-blue-950"
              aria-label="Change language"
            >
              {language === "FR" ? "EN" : "FR"}
            </button>
            <a
              href={`mailto:${email}`}
              className="bg-blue-950 px-3 py-2 text-xs font-bold text-white"
            >
              {t.contact}
            </a>
          </div>
        </div>
      </header>

      <main>
       

        {/* CATALOGUE PRODUITS */}

          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            

            {/* MENUS DES PRODUITS — RESTENT VISIBLES AU DÉFILEMENT */}
              <div className="sticky top-[120px] z-40 -mx-5 mt-10 border-b border-slate-200 bg-white/95 px-5 py-4 shadow-sm backdrop-blur lg:-mx-8 lg:px-8">
                <div className="flex flex-wrap justify-center gap-3">
                  {menus.map((menu) => (
                    <button
                      key={menu.id}
                      type="button"
                      onClick={() => {
                        setSelectedCategory(menu.id);
                        setSpicesOpen(false);
                        setBeansOpen(false);
                      }}
                      className={`border px-5 py-3 text-sm font-bold transition sm:px-7 ${
                        selectedCategory === menu.id
                          ? "border-blue-950 bg-blue-950 text-white"
                          : "border-slate-300 bg-white text-slate-700 hover:border-amber-400 hover:text-blue-950"
                      }`}
                      aria-pressed={selectedCategory === menu.id}
                    >
                      {menu.label}
                    </button>
                  ))}

                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setSpicesOpen((open) => !open)}
                      className={`flex items-center gap-3 border px-5 py-3 text-sm font-bold transition sm:px-7 ${
                        spiceMenus.some((item) => item.id === selectedCategory)
                          ? "border-blue-950 bg-blue-950 text-white"
                          : "border-slate-300 bg-white text-slate-700 hover:border-amber-400 hover:text-blue-950"
                      }`}
                      aria-expanded={spicesOpen}
                      aria-haspopup="true"
                    >
                      {language === "FR" ? "Épices" : "Spices"}
                      <span aria-hidden="true" className={`transition ${spicesOpen ? "rotate-180" : ""}`}>⌄</span>
                    </button>

                    {spicesOpen && (
                      <div className="absolute left-1/2 top-full z-50 mt-2 max-h-[65vh] w-60 -translate-x-1/2 overflow-y-auto border border-slate-200 bg-white py-2 shadow-xl">
                        {spiceMenus.map((menu) => (
                          <button
                            key={menu.id}
                            type="button"
                            onClick={() => {
                              setSelectedCategory(menu.id);
                              setSpicesOpen(false);
                            }}
                            className={`block w-full px-5 py-3 text-left text-sm font-semibold transition ${
                              selectedCategory === menu.id
                                ? "bg-blue-950 text-white"
                                : "text-slate-700 hover:bg-amber-50 hover:text-blue-950"
                            }`}
                            aria-pressed={selectedCategory === menu.id}
                          >
                            {menu.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setBeansOpen((open) => !open)}
                      className={`flex items-center gap-3 border px-5 py-3 text-sm font-bold transition sm:px-7 ${
                        beanMenus.some((item) => item.id === selectedCategory)
                          ? "border-blue-950 bg-blue-950 text-white"
                          : "border-slate-300 bg-white text-slate-700 hover:border-amber-400 hover:text-blue-950"
                      }`}
                      aria-expanded={beansOpen}
                      aria-haspopup="true"
                    >
                      {language === "FR" ? "Haricots" : "Beans"}
                      <span aria-hidden="true" className={`transition ${beansOpen ? "rotate-180" : ""}`}>⌄</span>
                    </button>
                    {beansOpen && (
                      <div className="absolute left-1/2 top-full z-50 mt-2 max-h-[65vh] w-64 -translate-x-1/2 overflow-y-auto border border-slate-200 bg-white py-2 shadow-xl">
                        {beanMenus.map((menu) => (
                          <button
                            key={menu.id}
                            type="button"
                            onClick={() => {
                              setSelectedCategory(menu.id);
                              setBeansOpen(false);
                            }}
                            className={`block w-full px-5 py-3 text-left text-sm font-semibold transition ${
                              selectedCategory === menu.id
                                ? "bg-blue-950 text-white"
                                : "text-slate-700 hover:bg-amber-50 hover:text-blue-950"
                            }`}
                            aria-pressed={selectedCategory === menu.id}
                          >
                            {menu.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>

            {/* CONTENU SELON LE MENU SÉLECTIONNÉ */}
            {selectedCategory === "pois-cap" ? (
              <section className="mt-12 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                {/* Présentation principale */}
                <div className="grid lg:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setLightboxImage({
                      src: "/images/pois-cap.jpg",
                      alt: language === "FR" ? "Pois du Cap de Madagascar" : "Madagascar Cape Peas"
                    })}
                    className="group relative block min-h-[300px] cursor-zoom-in overflow-hidden bg-slate-100 text-left lg:min-h-[480px]"
                    aria-label={language === "FR" ? "Agrandir la photo des Pois du Cap" : "Enlarge Cape Peas photo"}
                  >
                    <img
                      src="/images/pois-cap.jpg"
                      alt={language === "FR" ? "Pois du Cap de Madagascar" : "Madagascar Cape Peas"}
                      className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      loading="lazy"
                      onError={(event) => {
                        event.currentTarget.onerror = null;
                        event.currentTarget.style.display = "none";
                      }}
                    />
                    <span className="absolute right-4 top-4 rounded-full bg-blue-950/85 px-4 py-2 text-xs font-bold text-white shadow">
                      {language === "FR" ? "Cliquer pour agrandir ⤢" : "Click to enlarge ⤢"}
                    </span>
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/70 to-transparent p-6 sm:p-8">
                      <span className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/95 px-4 py-2 text-xs font-bold uppercase tracking-widest text-blue-950">
                        <span className="h-2 w-2 rounded-full bg-amber-500" />
                        {language === "FR" ? "Origine Madagascar" : "Origin Madagascar"}
                      </span>
                    </div>
                  </button>

                  <div className="flex flex-col justify-center px-6 py-9 sm:px-10 sm:py-12 lg:px-12">
                    <p className="text-xs font-bold tracking-[0.25em] text-amber-600">
                      {language === "FR"
                        ? "GRAINES SÈCHES DE LÉGUMINEUSES (Phaseolus lunatus L.)"
                        
                        : "DRIED LEGUME SEEDS (Phaseolus lunatus L.)"}
                    </p>
                    <h2 className="mt-4 text-3xl font-bold leading-tight text-blue-950 sm:text-4xl">
                      {language === "FR" ? "Pois du Cap de Madagascar (KABARO)" : "Madagascar Cape Peas (KABARO)"}
                    </h2>
                    <div className="mt-6 h-1 w-16 bg-amber-400" />
                    <p className="mt-6 text-base leading-8 text-slate-600">
                      {language === "FR"
                        ? "Le Pois du Cap, également appelé kabaro à Madagascar, est une légumineuse consommée dans l’alimentation humaine. Premium World Services présente ce produit agricole malgache aux partenaires commerciaux et acheteurs intéressés par son origine et ses caractéristiques."
                        : "Cape peas, known as kabaro in Madagascar, are legumes used for human consumption. Premium World Services presents this Malagasy agricultural product to business partners and buyers interested in its origin and characteristics."}
                    </p>
                    <p className="mt-4 text-base leading-8 text-slate-600">
                      {language === "FR"
                        ? "Selon la fiche technique fournie, le produit est constitué de graines sèches. Le séchage et le stockage doivent être réalisés dans un environnement propre et sec, à l’abri de l’humidité et des insectes, avec les sacs isolés du sol."
                        : "According to the supplied technical information, the product consists of dried seeds. Drying and storage should take place in a clean, dry environment, protected from moisture and insects, with bags kept off the floor."}
                    </p>
                    <p className="mt-4 text-base leading-8 text-slate-600">
                      {language === "FR"
                        ? "Le conditionnement indiqué est un sac sous vide de 1 kg, avec 12 sacs par carton, soit 12 kg par carton. Les spécifications et les conditions commerciales peuvent être confirmées lors de la demande."
                        : "The indicated packaging is a 1 kg vacuum-sealed bag, with 12 bags per carton, or 12 kg per carton. Specifications and commercial terms can be confirmed during an enquiry."}
                    </p>
                  
                      <a
                        href="/documents/fiche-technique-pois-du-cap.pdf"
                        download
                        className="mt-8 inline-flex w-fit items-center justify-center gap-3 bg-amber-400 px-6 py-4 text-sm font-bold text-blue-950 transition hover:bg-amber-300"
                      >
                        <span aria-hidden="true">↓</span>
                        {language === "FR"
                          ? "Télécharger la fiche technique PDF"
                          : "Download Technical Data Sheet"}
                      </a>

                  </div>
                </div>

                {/* Galerie photo */}
                <div className="border-t border-slate-200 px-6 py-8 sm:px-10">
                  <div className="grid gap-5 sm:grid-cols-2">
                    {[
                      {
                        src: "/images/pois-du-cap.png",
                        alt: language === "FR" ? "Graines sèches de Pois du Cap" : "Dried Cape Peas"
                      },
                      {
                        src: "/images/pois-du-cap-kabaro.jpg",
                        alt: language === "FR" ? "Gros plan des graines de Pois du Cap" : "Close-up of Cape Pea seeds"
                      }
                    ].map((photo) => (
                      <button
                        key={photo.src}
                        type="button"
                        onClick={() => setLightboxImage(photo)}
                        className="group relative overflow-hidden rounded-xl bg-slate-100 text-left focus:outline-none focus:ring-4 focus:ring-amber-300"
                        aria-label={language === "FR" ? `Agrandir : ${photo.alt}` : `Enlarge: ${photo.alt}`}
                      >
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          loading="lazy"
                          className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
                          onError={(event) => {
                            event.currentTarget.onerror = null;
                            event.currentTarget.style.display = "none";
                          }}
                        />
                        <span className="absolute bottom-3 right-3 rounded-full bg-blue-950/85 px-3 py-2 text-xs font-bold text-white">
                          ⤢ {language === "FR" ? "Agrandir" : "Enlarge"}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Caractéristiques issues de la fiche fournie */}
                <div className="border-t border-slate-200 px-6 py-9 sm:px-10">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-600">
                    {language === "FR" ? "Fiche descriptive" : "Product details"}
                  </p>
                  <h3 className="mt-2 text-2xl font-bold text-blue-950">
                    {language === "FR" ? "Caractéristiques du produit" : "Product specifications"}
                  </h3>
                  <div className="mt-6 overflow-hidden rounded-xl border border-slate-200">
                    <table className="w-full border-collapse text-left text-sm">
                      <tbody>
                        {[
                          [language === "FR" ? "Nom commun" : "Common name", "Pois du Cap (Phaseolus lunatus L.)"],
                          [language === "FR" ? "Origine" : "Origin", "Madagascar"],
                          [language === "FR" ? "Nature du produit" : "Product type", language === "FR" ? "Graines sèches de légumineuse" : "Dried legume seeds"],
                          [language === "FR" ? "Utilisation" : "Use", language === "FR" ? "Alimentation humaine" : "Human consumption"],
                          [language === "FR" ? "Poids de 1 000 graines" : "Weight of 1,000 seeds", "990 à 1 000 g"],
                          [language === "FR" ? "Valeurs nutritionnelles moyennes pour 100 g" : "Average nutritional values per 100 g", "275 kcal, 1.4 g " + (language === "FR" ? "de lipides et 45 g de protéines" : "fat and 45 g protein")],
                          [language === "FR" ? "Taux d’humidité" : "Moisture content", language === "FR" ? "12 % pour les graines sèches destinées au stockage" : "12% for dried seeds intended for storage"],
                          [language === "FR" ? "Germination" : "Germination", language === "FR" ? "Environ 5 à 10 jours dans des conditions favorables" : "Approximately 5 to 10 days under favourable conditions"],
                          [language === "FR" ? "Conditionnement" : "Packaging", language === "FR" ? "Sacs sous vide de 1 kg" : "1 kg vacuum-sealed bags"],
                          [language === "FR" ? "Emballage collectif" : "Outer packaging", language === "FR" ? "12 sacs de 1 kg par carton (12 kg par carton)" : "12 bags of 1 kg per carton (12 kg per carton)"],
                          [language === "FR" ? "Conservation" : "Storage", language === "FR" ? "Récipients propres, secs et hermétiques ; ou congélation après cuisson" : "Clean, dry, airtight containers; or freeze after cooking"],
                          [language === "FR" ? "Conditions de stockage" : "Storage conditions", language === "FR" ? "À l’abri de l’humidité et des insectes" : "Protected from moisture and insects"],
                          [language === "FR" ? "Humidité de stockage" : "Storage moisture", "12%"]
                        ].map(([label, value], index) => (
                          <tr key={label} className={index % 2 === 0 ? "bg-slate-50" : "bg-white"}>
                            <th scope="row" className="w-2/5 border-b border-slate-200 bg-blue-50 px-4 py-3 font-semibold text-blue-950 sm:px-5">
                              {label}
                            </th>
                            <td className="border-b border-slate-200 px-4 py-3 leading-6 text-slate-700 sm:px-5">
                              {value}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <p className="mt-4 text-xs italic leading-5 text-slate-500">
                    {language === "FR"
                      ? "Les valeurs indiquées sont données à titre indicatif pour une qualité supérieure de Pois du Cap (Phaseolus lunatus L.) et peuvent varier selon la variété et la grosseur des graines."
                      : "The values shown are indicative for a superior quality of Cape Peas (Phaseolus lunatus L.) and may vary according to variety and seed size."}
                  </p>
                </div>
              </section>
              
            ) : selectedCategory === "anis" ? (
              <section className="mt-12 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                {/* Présentation principale de l'anis étoilé */}
                <div className="grid lg:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setLightboxImage({
                      src: "/images/anis-etoile3.jpg",
                      alt: language === "FR" ? "Anis étoilé" : "Star anise"
                    })}
                    className="group relative block min-h-[300px] cursor-zoom-in overflow-hidden bg-slate-100 text-left lg:min-h-[480px]"
                    aria-label={language === "FR" ? "Agrandir la photo de l'anis étoilé" : "Enlarge star anise photo"}
                  >
                    <img
                      src="/images/anis-etoile3.jpg"
                      alt={language === "FR" ? "Anis étoilé" : "Star anise"}
                      className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <span className="absolute right-4 top-4 rounded-full bg-blue-950/85 px-4 py-2 text-xs font-bold text-white shadow">
                      {language === "FR" ? "Cliquer pour agrandir ⤢" : "Click to enlarge ⤢"}
                    </span>
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/70 to-transparent p-6 sm:p-8">
                      <span className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/95 px-4 py-2 text-xs font-bold uppercase tracking-widest text-blue-950">
                        <span className="h-2 w-2 rounded-full bg-amber-500" />
                        {language === "FR" ? "Produit agricole" : "Agricultural product"}
                      </span>
                    </div>
                  </button>

                  <div className="flex flex-col justify-center px-6 py-9 sm:px-10 sm:py-12 lg:px-12">
                    <p className="text-xs font-bold tracking-[0.25em] text-amber-600">
                      {language === "FR" ? "ÉPICE — ANIS ÉTOILÉ OU BADIANE" : "SPICE — STAR ANISE OR BADIANE"}
                    </p>
                    <h2 className="mt-4 text-3xl font-bold leading-tight text-blue-950 sm:text-4xl">
                      {language === "FR" ? "Anis étoilé ou Badiane" : "Star Anise or Badiane"}
                    </h2>
                    <div className="mt-6 h-1 w-16 bg-amber-400" />
                    <p className="mt-6 text-base leading-8 text-slate-600">
                      {language === "FR"
                        ? "L’anis étoilé est une épice reconnaissable à sa forme caractéristique en étoile et à son parfum aromatique. Premium World Services le présente dans sa sélection de produits agricoles destinée aux partenaires commerciaux et aux acheteurs internationaux."
                        : "Star anise is a spice recognised by its distinctive star shape and aromatic fragrance. Premium World Services presents it as part of its agricultural product selection for business partners and international buyers."}
                    </p>
                    <p className="mt-4 text-base leading-8 text-slate-600">
                      {language === "FR"
                        ? "Il peut être utilisé pour apporter une note aromatique à différentes préparations culinaires et boissons. Les caractéristiques recherchées peuvent être précisées selon les besoins de chaque acheteur."
                        : "It can be used to add an aromatic note to various culinary preparations and beverages. Desired product characteristics can be discussed according to each buyer’s requirements."}
                    </p>
                    <p className="mt-4 text-base leading-8 text-slate-600">
                      {language === "FR"
                        ? "Pour connaître les disponibilités, le conditionnement, les spécifications et les conditions commerciales, nous vous invitons à contacter notre équipe."
                        : "For information about availability, packaging, specifications and commercial terms, please contact our team."}
                    </p>
                    <a
                      href={`mailto:${email}?subject=${encodeURIComponent(language === "FR" ? "Demande d'informations - Anis étoilé" : "Product enquiry - Star Anise")}`}
                      className="mt-8 inline-flex w-fit items-center justify-center gap-3 bg-amber-400 px-6 py-4 text-sm font-bold text-blue-950 transition hover:bg-amber-300"
                    >
                      {language === "FR" ? "Demander des informations" : "Request information"}
                      <span aria-hidden="true">→</span>
                    </a>
                  </div>
                </div>

                {/* Galerie photo */}
                <div className="border-t border-slate-200 px-6 py-8 sm:px-10">
                  <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-amber-600">
                    {language === "FR" ? "Galerie photos" : "Photo gallery"}
                  </p>
                  <div className="grid gap-5 sm:grid-cols-2">
                    {[
                      {
                        src: "/images/anis-etoile.jpg",
                        alt: language === "FR" ? "Anis étoilé — vue détaillée" : "Star anise — detailed view"
                      },
                      {
                        src: "/images/anis-etoile2.jpg",
                        alt: language === "FR" ? "Anis étoilé — présentation du produit" : "Star anise — product presentation"
                      }
                    ].map((photo) => (
                      <button
                        key={photo.src}
                        type="button"
                        onClick={() => setLightboxImage(photo)}
                        className="group relative overflow-hidden rounded-xl bg-slate-100 text-left focus:outline-none focus:ring-4 focus:ring-amber-300"
                        aria-label={language === "FR" ? `Agrandir : ${photo.alt}` : `Enlarge: ${photo.alt}`}
                      >
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          loading="lazy"
                          className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
                        />
                        <span className="absolute bottom-3 right-3 rounded-full bg-blue-950/85 px-3 py-2 text-xs font-bold text-white">
                          ⤢ {language === "FR" ? "Agrandir" : "Enlarge"}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Informations générales */}
                <div className="border-t border-slate-200 px-6 py-9 sm:px-10">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-600">
                    {language === "FR" ? "Informations produit" : "Product information"}
                  </p>
                  <h3 className="mt-2 text-2xl font-bold text-blue-950">
                    {language === "FR" ? "À propos de notre anis étoilé" : "About our star anise"}
                  </h3>
                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-xl bg-slate-50 p-5">
                      <p className="text-sm font-bold text-blue-950">
                        {language === "FR" ? "Catégorie" : "Category"}
                      </p>
                      <p className="mt-2 text-sm leading-6 text-slate-600">
                        {language === "FR" ? "Épice" : "Spice"}
                      </p>
                    </div>
                    <div className="rounded-xl bg-slate-50 p-5">
                      <p className="text-sm font-bold text-blue-950">
                        {language === "FR" ? "Aspect" : "Appearance"}
                      </p>
                      <p className="mt-2 text-sm leading-6 text-slate-600">
                        {language === "FR" ? "Fruits secs en forme d’étoile" : "Dried, star-shaped fruits"}
                      </p>
                    </div>
                    <div className="rounded-xl bg-slate-50 p-5">
                      <p className="text-sm font-bold text-blue-950">
                        {language === "FR" ? "Utilisation" : "Uses"}
                      </p>
                      <p className="mt-2 text-sm leading-6 text-slate-600">
                        {language === "FR" ? "Préparations culinaires et boissons" : "Culinary preparations and beverages"}
                      </p>
                    </div>
                    <div className="rounded-xl bg-slate-50 p-5">
                      <p className="text-sm font-bold text-blue-950">
                        {language === "FR" ? "Conditionnement et disponibilité" : "Packaging and availability"}
                      </p>
                      <p className="mt-2 text-sm leading-6 text-slate-600">
                        {language === "FR" ? "À confirmer selon la demande" : "To be confirmed according to the enquiry"}
                      </p>
                    </div>
                  </div>
                  <p className="mt-5 text-xs italic leading-5 text-slate-500">
                    {language === "FR"
                      ? "Les spécifications, les volumes disponibles et les conditions de livraison sont à confirmer lors de la demande commerciale."
                      : "Specifications, available volumes and delivery terms are to be confirmed during the business enquiry."}
                  </p>
                </div>

                {/* POUDRE D'ANIS ÉTOILÉ */}
                <div className="border-t border-slate-200 px-6 py-10 sm:px-10">
                  <div className="mx-auto max-w-4xl text-center">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-600">
                      {language === "FR" ? "PRODUIT MOULU" : "GROUND PRODUCT"}
                    </p>

                    <h3 className="mt-3 text-2xl font-bold text-blue-950 sm:text-3xl">
                      {language === "FR"
                        ? "Poudre d'Anis étoilé"
                        : "Star Anise Powder"}
                    </h3>

                    <div className="mx-auto mt-5 h-1 w-16 bg-amber-400" />

                    <p className="mt-6 text-base leading-8 text-slate-600">
                      {language === "FR"
                        ? "La poudre d'Anis étoilé est obtenue à partir de fruits d'anis étoilé finement moulus. Elle conserve le parfum aromatique caractéristique de cette épice et peut être utilisée comme ingrédient dans différentes préparations culinaires et boissons."
                        : "Star anise powder is obtained from finely ground star anise fruits. It retains the characteristic aromatic fragrance of this spice and can be used as an ingredient in various culinary preparations and beverages."}
                    </p>

                    <p className="mt-4 text-base leading-8 text-slate-600">
                      {language === "FR"
                        ? "Premium World Services propose ce produit dans sa sélection d'épices destinée aux partenaires commerciaux et aux acheteurs internationaux. Les spécifications, le conditionnement et les disponibilités peuvent être étudiés selon les besoins de chaque acheteur."
                        : "Premium World Services offers this product as part of its spice selection for business partners and international buyers. Specifications, packaging and availability can be discussed according to each buyer's requirements."}
                    </p>
                  </div>

                  {/* Galerie photos de la poudre d'anis */}
                  <div className="mt-10">
                    <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-amber-600">
                      {language === "FR"
                        ? "Galerie — Poudre d'Anis étoilé"
                        : "Gallery — Star Anise Powder"}
                    </p>
    
                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                      {[
                        {
                          src: "/images/poudre-anis.jpg",
                          alt: language === "FR"
                            ? "Poudre d'anis étoilé"
                            : "Star anise powder"
                        },
                        {
                          src: "/images/poudre-anis-etoile.jpeg",
                          alt: language === "FR"
                            ? "Poudre d'anis étoilé moulue"
                            : "Ground star anise powder"
                        },
                        {
                          src: "/images/moulu-anis.jpg",
                          alt: language === "FR"
                            ? "Anis étoilé moulu"
                            : "Ground star anise"
                        }
                      ].map((photo) => (
                        <button
                          key={photo.src}
                          type="button"
                          onClick={() => setLightboxImage(photo)}
                          className="group relative overflow-hidden rounded-xl bg-slate-100 text-left focus:outline-none focus:ring-4 focus:ring-amber-300"
                          aria-label={
                            language === "FR"
                              ? `Agrandir : ${photo.alt}`
                              : `Enlarge: ${photo.alt}`
                          }
                        >
                          <img
                            src={photo.src}
                            alt={photo.alt}
                            loading="lazy"
                            className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
                          />

                          <span className="absolute bottom-3 right-3 rounded-full bg-blue-950/85 px-3 py-2 text-xs font-bold text-white">
                            ⤢ {language === "FR" ? "Agrandir" : "Enlarge"}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Contact pour la poudre d'anis */}
                  <div className="mt-10 text-center">
                    <a
                      href={`mailto:${email}?subject=${encodeURIComponent(
                        language === "FR"
                          ? "Demande d'informations - Poudre d'Anis étoilé"
                          : "Product enquiry - Star Anise Powder"
                      )}`}
                      className="inline-flex items-center justify-center gap-3 bg-amber-400 px-6 py-4 text-sm font-bold text-blue-950 transition hover:bg-amber-300"
                    >
                      {language === "FR"
                        ? "Demander des informations"
                        : "Request information"}
                      <span aria-hidden="true">→</span>
                    </a>
                  </div>
                </div>

              </section>
              
      ) : selectedCategory === "cannelle" ? (

          <section className="mt-12 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

            {/* Présentation principale */}

            <div className="grid lg:grid-cols-2">

              <button
                type="button"
                onClick={() =>
                  setLightboxImage({
                    src: "/images/cannelle.jpg",
                    alt: t.cinnamonTitle,
                  })
                }
                className="group relative block min-h-[300px] cursor-zoom-in overflow-hidden bg-slate-100 text-left lg:min-h-[480px]"
                aria-label={
                  language === "FR"
                    ? "Agrandir la photo de cannelle"
                    : "Enlarge cinnamon photo"
                }
              >
                <img
                  src="/images/cannelle.jpg"
                  alt={t.cinnamonTitle}
                  className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  loading="lazy"
                />

                <span className="absolute right-4 top-4 rounded-full bg-blue-950/85 px-4 py-2 text-xs font-bold text-white shadow">
                  {language === "FR"
                    ? "Cliquer pour agrandir ⤢"
                    : "Click to enlarge ⤢"}
                </span>

                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/70 to-transparent p-6 sm:p-8">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/95 px-4 py-2 text-xs font-bold uppercase tracking-widest text-blue-950">
                    <span className="h-2 w-2 rounded-full bg-amber-500" />
                    {language === "FR"
                      ? "Origine Madagascar"
                      : "Origin Madagascar"}
                  </span>
                </div>
              </button>

              {/* Texte descriptif */}

              <div className="flex flex-col justify-center px-6 py-9 sm:px-10 sm:py-12 lg:px-12">

                <p className="text-xs font-bold tracking-[0.25em] text-amber-600">
                  {t.cinnamonSubtitle}
                </p>

                <h2 className="mt-4 text-3xl font-bold leading-tight text-blue-950 sm:text-4xl">
                  {t.cinnamonTitle}
                </h2>

                <div className="mt-6 h-1 w-16 bg-amber-400" />

                <p className="mt-6 text-base leading-8 text-slate-600">
                  {t.cinnamonDescription}
                </p>

                <p className="mt-4 text-base leading-8 text-slate-600">
                  {t.cinnamonDescription2}
                </p>

                <p className="mt-4 text-base leading-8 text-slate-600">
                  {t.cinnamonDescription3}
                </p>

                <a
                  href={`mailto:${email}?subject=${encodeURIComponent(
                    language === "FR"
                      ? "Demande d'informations - Cannelle"
                      : "Product enquiry - Cinnamon"
                  )}`}
                  className="mt-8 inline-flex w-fit items-center justify-center gap-3 bg-amber-400 px-6 py-4 text-sm font-bold text-blue-950 transition hover:bg-amber-300"
                >
                  {t.details}
                  <span aria-hidden="true">→</span>
                </a>

              </div>
            </div>

            {/* Galerie photos */}

            <div className="border-t border-slate-200 px-6 py-8 sm:px-10">

              <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-amber-600">
                {t.cinnamonGallery}
              </p>

              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

                {[
                  {
                    src: "/images/cannelle2.jpg",
                    alt:
                      language === "FR"
                        ? "Bâtons de cannelle"
                        : "Cinnamon sticks",
                  },
                  {
                    src: "/images/cannelle3.jpg",
                    alt:
                      language === "FR"
                        ? "Cannelle de Madagascar"
                        : "Madagascar cinnamon",
                  },
                  {
                    src: "/images/cannelle-poudre.jpg",
                    alt:
                      language === "FR"
                        ? "Poudre de cannelle"
                        : "Cinnamon powder",
                  },
                ].map((photo) => (
                  <button
                    key={photo.src}
                    type="button"
                    onClick={() => setLightboxImage(photo)}
                    className="group relative overflow-hidden rounded-xl bg-slate-100 text-left focus:outline-none focus:ring-4 focus:ring-amber-300"
                    aria-label={
                      language === "FR"
                        ? `Agrandir : ${photo.alt}`
                        : `Enlarge: ${photo.alt}`
                    }
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
                    />

                    <span className="absolute bottom-3 right-3 rounded-full bg-blue-950/85 px-3 py-2 text-xs font-bold text-white">
                      ⤢ {language === "FR" ? "Agrandir" : "Enlarge"}
                    </span>
                  </button>
                ))}

              </div>
            </div>

            {/* Informations générales */}

            <div className="border-t border-slate-200 px-6 py-9 sm:px-10">

              <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-600">
                {language === "FR"
                  ? "Informations produit"
                  : "Product information"}
              </p>

              <h3 className="mt-2 text-2xl font-bold text-blue-950">
                {t.cinnamonInformation}
              </h3>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">

                {[
                  {
                    title:
                      language === "FR" ? "Catégorie" : "Category",
                    value: t.cinnamonCategory,
                  },
                  {
                    title:
                      language === "FR" ? "Aspect" : "Appearance",
                    value: t.cinnamonAppearance,
                  },
                  {
                    title:
                      language === "FR" ? "Utilisation" : "Uses",
                    value: t.cinnamonUses,
                  },
                  {
                    title:
                      language === "FR"
                        ? "Conditionnement et disponibilité"
                        : "Packaging and availability",
                    value: t.cinnamonPackaging,
                  },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="rounded-xl bg-slate-50 p-5"
                  >
                    <p className="text-sm font-bold text-blue-950">
                      {item.title}
                    </p>

                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      {item.value}
                    </p>
                  </div>
                ))}

              </div>

              <p className="mt-5 text-xs italic leading-5 text-slate-500">
                {language === "FR"
                  ? "Les spécifications, les volumes disponibles et les conditions de livraison sont à confirmer lors de la demande commerciale."
                  : "Specifications, available volumes and delivery terms are to be confirmed during the business enquiry."}
              </p>

            </div>

          </section>
          ) : selectedCategory === "girofle" ? (
          <section className="mt-12 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

            {/* Présentation principale du girofle */}

            <div className="grid lg:grid-cols-2">

              <button
                type="button"
                onClick={() =>
                  setLightboxImage({
                    src: "/images/girofle.jpg",
                    alt: t.cloveTitle,
                  })
                }
                className="group relative block min-h-[300px] cursor-zoom-in overflow-hidden bg-slate-100 text-left lg:min-h-[480px]"
                aria-label={
                  language === "FR"
                    ? "Agrandir la photo du girofle"
                    : "Enlarge cloves photo"
                }
              >
                <img
                  src="/images/girofle.jpg"
                  alt={t.cloveTitle}
                  className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  loading="lazy"
                />

                <span className="absolute right-4 top-4 rounded-full bg-blue-950/85 px-4 py-2 text-xs font-bold text-white shadow">
                  {language === "FR"
                    ? "Cliquer pour agrandir ⤢"
                    : "Click to enlarge ⤢"}
                </span>

                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/70 to-transparent p-6 sm:p-8">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/95 px-4 py-2 text-xs font-bold uppercase tracking-widest text-blue-950">
                    <span className="h-2 w-2 rounded-full bg-amber-500" />
                    {language === "FR" ? "Origine Madagascar" : "Origin Madagascar"}
                  </span>
                </div>
              </button>

              {/* Texte descriptif */}

              <div className="flex flex-col justify-center px-6 py-9 sm:px-10 sm:py-12 lg:px-12">

                <p className="text-xs font-bold tracking-[0.25em] text-amber-600">
                  {t.cloveSubtitle}
                </p>

                <h2 className="mt-4 text-3xl font-bold leading-tight text-blue-950 sm:text-4xl">
                  {t.cloveTitle}
                </h2>

                <div className="mt-6 h-1 w-16 bg-amber-400" />

                <p className="mt-6 text-base leading-8 text-slate-600">
                  {t.cloveDescription}
                </p>

                <p className="mt-4 text-base leading-8 text-slate-600">
                  {t.cloveDescription2}
                </p>

                <p className="mt-4 text-base leading-8 text-slate-600">
                  {t.cloveDescription3}
                </p>

                <a
                  href={`mailto:${email}?subject=${encodeURIComponent(
                    language === "FR"
                      ? "Demande d'informations - Girofle"
                      : "Product enquiry - Cloves"
                  )}`}
                  className="mt-8 inline-flex w-fit items-center justify-center gap-3 bg-amber-400 px-6 py-4 text-sm font-bold text-blue-950 transition hover:bg-amber-300"
                >
                  {t.details}
                  <span aria-hidden="true">→</span>
                </a>

              </div>
            </div>

            {/* Galerie photos */}

            <div className="border-t border-slate-200 px-6 py-8 sm:px-10">

              <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-amber-600">
                {t.cloveGallery}
              </p>

              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

                {[
                  {
                    src: "/images/girofle2.jpg",
                    alt: language === "FR" ? "Girofle entier" : "Whole cloves",
                  },
                  {
                    src: "/images/girofle3.jpg",
                    alt: language === "FR" ? "Girofle de Madagascar" : "Madagascar cloves",
                  },
                  {
                    src: "/images/girofle-poudre.jpg",
                    alt: language === "FR" ? "Poudre de girofle" : "Clove powder",
                  },
                ].map((photo) => (
                  <button
                    key={photo.src}
                    type="button"
                    onClick={() => setLightboxImage(photo)}
                    className="group relative overflow-hidden rounded-xl bg-slate-100 text-left focus:outline-none focus:ring-4 focus:ring-amber-300"
                    aria-label={
                      language === "FR"
                        ? `Agrandir : ${photo.alt}`
                        : `Enlarge: ${photo.alt}`
                    }
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
                    />

                    <span className="absolute bottom-3 right-3 rounded-full bg-blue-950/85 px-3 py-2 text-xs font-bold text-white">
                      ⤢ {language === "FR" ? "Agrandir" : "Enlarge"}
                    </span>
                  </button>
                ))}

              </div>
            </div>

            {/* Informations générales */}

            <div className="border-t border-slate-200 px-6 py-9 sm:px-10">

              <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-600">
                {language === "FR" ? "Informations produit" : "Product information"}
              </p>

              <h3 className="mt-2 text-2xl font-bold text-blue-950">
                {t.cloveInformation}
              </h3>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">

                {[
                  {
                    title: language === "FR" ? "Catégorie" : "Category",
                    value: t.cloveCategory,
                  },
                  {
                    title: language === "FR" ? "Aspect" : "Appearance",
                    value: t.cloveAppearance,
                  },
                  {
                    title: language === "FR" ? "Utilisation" : "Uses",
                    value: t.cloveUses,
                  },
                  {
                    title: language === "FR"
                      ? "Conditionnement et disponibilité"
                      : "Packaging and availability",
                    value: t.clovePackaging,
                  },
                ].map((item, index) => (
                  <div key={index} className="rounded-xl bg-slate-50 p-5">
                    <p className="text-sm font-bold text-blue-950">
                      {item.title}
                    </p>

                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      {item.value}
                    </p>
                  </div>
                ))}

              </div>

              <p className="mt-5 text-xs italic leading-5 text-slate-500">
                {language === "FR"
                  ? "Les spécifications, les volumes disponibles et les conditions de livraison sont à confirmer lors de la demande commerciale."
                  : "Specifications, available volumes and delivery terms are to be confirmed during the business enquiry."}
              </p>

            </div>

          </section>
              ) : selectedBean ? (
                <section className="mt-12 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                  <div className="grid lg:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => setLightboxImage({ src: selectedBean.image, alt: selectedBean.title })}
                      className="group relative block min-h-[300px] cursor-zoom-in overflow-hidden bg-slate-100 text-left lg:min-h-[480px]"
                      aria-label={language === "FR" ? `Agrandir la photo : ${selectedBean.title}` : `Enlarge photo: ${selectedBean.title}`}
                    >
                      <img
                        src={selectedBean.image}
                        alt={selectedBean.title}
                        className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        loading="lazy"
                        onError={(event) => { event.currentTarget.style.display = "none"; }}
                      />
                      <span className="absolute right-4 top-4 rounded-full bg-blue-950/85 px-4 py-2 text-xs font-bold text-white shadow">
                        {language === "FR" ? "Cliquer pour agrandir ⤢" : "Click to enlarge ⤢"}
                      </span>
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/70 to-transparent p-6 sm:p-8">
                        <span className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/95 px-4 py-2 text-xs font-bold uppercase tracking-widest text-blue-950">
                          <span className="h-2 w-2 rounded-full bg-amber-500" />
                          {language === "FR" ? "Origine Madagascar" : "Origin Madagascar"}
                        </span>
                      </div>
                    </button>
                    <div className="flex flex-col justify-center px-6 py-9 sm:px-10 sm:py-12 lg:px-12">
                      <p className="text-xs font-bold tracking-[0.25em] text-amber-600">{selectedBean.subtitle}</p>
                      <h2 className="mt-4 text-3xl font-bold leading-tight text-blue-950 sm:text-4xl">{selectedBean.title}</h2>
                      <div className="mt-6 h-1 w-16 bg-amber-400" />
                      {selectedBean.description.map((paragraph, index) => (
                        <p key={index} className="mt-6 text-base leading-8 text-slate-600">{paragraph}</p>
                      ))}
                      <a
                        href={`mailto:${email}?subject=${encodeURIComponent(`${language === "FR" ? "Demande d'informations" : "Product enquiry"} - ${selectedBean.title}`)}`}
                        className="mt-8 inline-flex w-fit items-center justify-center gap-3 bg-amber-400 px-6 py-4 text-sm font-bold text-blue-950 transition hover:bg-amber-300"
                      >
                        {t.details}<span aria-hidden="true">→</span>
                      </a>
                    </div>
                  </div>
                  <div className="border-t border-slate-200 px-6 py-9 sm:px-10">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-600">{language === "FR" ? "Informations produit" : "Product information"}</p>
                    <h3 className="mt-2 text-2xl font-bold text-blue-950">{language === "FR" ? `À propos de ${selectedBean.title}` : `About ${selectedBean.title}`}</h3>
                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                      {[
                        { title: language === "FR" ? "Catégorie" : "Category", value: language === "FR" ? "Légumineuse" : "Legume" },
                        { title: language === "FR" ? "Aspect" : "Appearance", value: selectedBean.appearance },
                        { title: language === "FR" ? "Utilisation" : "Uses", value: selectedBean.uses },
                        { title: language === "FR" ? "Conditionnement et disponibilité" : "Packaging and availability", value: language === "FR" ? "À confirmer selon la demande" : "To be confirmed according to the enquiry" }
                      ].map((item) => (
                        <div key={item.title} className="rounded-xl bg-slate-50 p-5">
                          <p className="text-sm font-bold text-blue-950">{item.title}</p>
                          <p className="mt-2 text-sm leading-6 text-slate-600">{item.value}</p>
                        </div>
                      ))}
                    </div>
                    <p className="mt-5 text-xs italic leading-5 text-slate-500">
                      {language === "FR" ? "Les spécifications, les volumes disponibles et les conditions de livraison sont à confirmer lors de la demande commerciale." : "Specifications, available volumes and delivery terms are to be confirmed during the business enquiry."}
                    </p>
                  </div>
                </section>
              ) : selectedMaize ? (
                <section className="mt-12 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                  <div className="grid lg:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => setLightboxImage({ src: selectedMaize.image, alt: selectedMaize.title })}
                      className="group relative block min-h-[300px] cursor-zoom-in overflow-hidden bg-slate-100 text-left lg:min-h-[480px]"
                      aria-label={language === "FR" ? `Agrandir la photo : ${selectedMaize.title}` : `Enlarge photo: ${selectedMaize.title}`}
                    >
                      <img
                        src={selectedMaize.image}
                        alt={selectedMaize.title}
                        className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        loading="lazy"
                        onError={(event) => { event.currentTarget.style.display = "none"; }}
                      />
                      <span className="absolute right-4 top-4 rounded-full bg-blue-950/85 px-4 py-2 text-xs font-bold text-white shadow">
                        {language === "FR" ? "Cliquer pour agrandir ⤢" : "Click to enlarge ⤢"}
                      </span>
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/70 to-transparent p-6 sm:p-8">
                        <span className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/95 px-4 py-2 text-xs font-bold uppercase tracking-widest text-blue-950">
                          <span className="h-2 w-2 rounded-full bg-amber-500" />
                          {language === "FR" ? "Origine Madagascar" : "Origin Madagascar"}
                        </span>
                      </div>
                    </button>
                    <div className="flex flex-col justify-center px-6 py-9 sm:px-10 sm:py-12 lg:px-12">
                      <p className="text-xs font-bold tracking-[0.25em] text-amber-600">{selectedMaize.subtitle}</p>
                      <h2 className="mt-4 text-3xl font-bold leading-tight text-blue-950 sm:text-4xl">{selectedMaize.title}</h2>
                      <div className="mt-6 h-1 w-16 bg-amber-400" />
                      {selectedMaize.description.map((paragraph, index) => (
                        <p key={index} className="mt-6 text-base leading-8 text-slate-600">{paragraph}</p>
                      ))}
                      <a
                        href={`mailto:${email}?subject=${encodeURIComponent(`${language === "FR" ? "Demande d'informations" : "Product enquiry"} - ${selectedMaize.title}`)}`}
                        className="mt-8 inline-flex w-fit items-center justify-center gap-3 bg-amber-400 px-6 py-4 text-sm font-bold text-blue-950 transition hover:bg-amber-300"
                      >
                        {t.details}<span aria-hidden="true">→</span>
                      </a>
                    </div>
                  </div>
                  <div className="border-t border-slate-200 px-6 py-9 sm:px-10">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-600">{language === "FR" ? "Informations produit" : "Product information"}</p>
                    <h3 className="mt-2 text-2xl font-bold text-blue-950">{language === "FR" ? `À propos de ${selectedMaize.title}` : `About ${selectedMaize.title}`}</h3>
                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                      {[
                        { title: language === "FR" ? "Catégorie" : "Category", value: language === "FR" ? "Céréale" : "Cereal" },
                        { title: language === "FR" ? "Aspect" : "Appearance", value: selectedMaize.appearance },
                        { title: language === "FR" ? "Utilisation" : "Uses", value: selectedMaize.uses },
                        { title: language === "FR" ? "Conditionnement et disponibilité" : "Packaging and availability", value: language === "FR" ? "À confirmer selon la demande" : "To be confirmed according to the enquiry" }
                      ].map((item) => (
                        <div key={item.title} className="rounded-xl bg-slate-50 p-5">
                          <p className="text-sm font-bold text-blue-950">{item.title}</p>
                          <p className="mt-2 text-sm leading-6 text-slate-600">{item.value}</p>
                        </div>
                      ))}
                    </div>
                    <p className="mt-5 text-xs italic leading-5 text-slate-500">
                      {language === "FR" ? "Les spécifications, les volumes disponibles et les conditions de livraison sont à confirmer lors de la demande commerciale." : "Specifications, available volumes and delivery terms are to be confirmed during the business enquiry."}
                    </p>
                  </div>
                </section>
              ) : selectedSpice ? (
                <section className="mt-12 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                  {/* Présentation principale de l'épice sélectionnée */}
                  <div className="grid lg:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => setLightboxImage({ src: selectedSpice.image, alt: selectedSpice.title })}
                      className="group relative block min-h-[300px] cursor-zoom-in overflow-hidden bg-slate-100 text-left lg:min-h-[480px]"
                      aria-label={language === "FR" ? `Agrandir la photo : ${selectedSpice.title}` : `Enlarge photo: ${selectedSpice.title}`}
                    >
                      <img
                        src={selectedSpice.image}
                        alt={selectedSpice.title}
                        className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        loading="lazy"
                        onError={(event) => {
                          event.currentTarget.style.display = "none";
                        }}
                      />
                      <span className="absolute right-4 top-4 rounded-full bg-blue-950/85 px-4 py-2 text-xs font-bold text-white shadow">
                        {language === "FR" ? "Cliquer pour agrandir ⤢" : "Click to enlarge ⤢"}
                      </span>
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/70 to-transparent p-6 sm:p-8">
                        <span className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/95 px-4 py-2 text-xs font-bold uppercase tracking-widest text-blue-950">
                          <span className="h-2 w-2 rounded-full bg-amber-500" />
                          {language === "FR" ? "Origine Madagascar" : "Origin Madagascar"}
                        </span>
                      </div>
                    </button>

                    <div className="flex flex-col justify-center px-6 py-9 sm:px-10 sm:py-12 lg:px-12">
                      <p className="text-xs font-bold tracking-[0.25em] text-amber-600">
                        {selectedSpice.subtitle}
                      </p>
                      <h2 className="mt-4 text-3xl font-bold leading-tight text-blue-950 sm:text-4xl">
                        {selectedSpice.title}
                      </h2>
                      <div className="mt-6 h-1 w-16 bg-amber-400" />
                      {selectedSpice.description.map((paragraph, index) => (
                        <p key={index} className="mt-6 text-base leading-8 text-slate-600">
                          {paragraph}
                        </p>
                      ))}
                      <a
                        href={`mailto:${email}?subject=${encodeURIComponent(
                          `${language === "FR" ? "Demande d'informations" : "Product enquiry"} - ${selectedSpice.title}`
                        )}`}
                        className="mt-8 inline-flex w-fit items-center justify-center gap-3 bg-amber-400 px-6 py-4 text-sm font-bold text-blue-950 transition hover:bg-amber-300"
                      >
                        {t.details}
                        <span aria-hidden="true">→</span>
                      </a>
                    </div>
                  </div>

                  {/* Informations générales */}
                  <div className="border-t border-slate-200 px-6 py-9 sm:px-10">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-600">
                      {language === "FR" ? "Informations produit" : "Product information"}
                    </p>
                    <h3 className="mt-2 text-2xl font-bold text-blue-950">
                      {language === "FR" ? `À propos de ${selectedSpice.title}` : `About ${selectedSpice.title}`}
                    </h3>
                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                      {[
                        { title: language === "FR" ? "Catégorie" : "Category", value: language === "FR" ? "Épice" : "Spice" },
                        { title: language === "FR" ? "Aspect" : "Appearance", value: selectedSpice.appearance },
                        { title: language === "FR" ? "Utilisation" : "Uses", value: selectedSpice.uses },
                        {
                          title: language === "FR" ? "Conditionnement et disponibilité" : "Packaging and availability",
                          value: language === "FR" ? "À confirmer selon la demande" : "To be confirmed according to the enquiry"
                        }
                      ].map((item) => (
                        <div key={item.title} className="rounded-xl bg-slate-50 p-5">
                          <p className="text-sm font-bold text-blue-950">{item.title}</p>
                          <p className="mt-2 text-sm leading-6 text-slate-600">{item.value}</p>
                        </div>
                      ))}
                    </div>
                    <p className="mt-5 text-xs italic leading-5 text-slate-500">
                      {language === "FR"
                        ? "Les spécifications, les volumes disponibles et les conditions de livraison sont à confirmer lors de la demande commerciale."
                        : "Specifications, available volumes and delivery terms are to be confirmed during the business enquiry."}
                    </p>
                  </div>
                </section>
              ) : (
                <div className="mt-10 grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {selectedProducts.map((product) => (
                  <article
                    key={product.id}
                    className="group overflow-hidden rounded-xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                  >
                    <div className="overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
                        loading="lazy"
                        onError={(event) => {
                          event.currentTarget.onerror = null;
                          event.currentTarget.src = "/images/vanille_noir.png";
                        }}
                      />
                    </div>
                    <div className="p-6 sm:p-7">
                      <p className="text-xs font-bold uppercase tracking-wide text-slate-700">
                        {product.category}
                      </p>
                      <h3 className="mt-2 text-lg font-bold leading-7 text-blue-950">
                        {product.name}
                      </h3>
                      <div className="mt-4 h-1 w-12 bg-amber-400" />
                      <div className="mt-5 space-y-2 text-sm leading-6 text-slate-700">
                        {product.description.map((detail, index) => (
                          <p key={`${product.id}-detail-${index}`}>{detail}</p>
                        ))}
                      </div>
                      <a
                        href={`mailto:${email}?subject=${encodeURIComponent(
                          `${
                            language === "FR"
                              ? "Demande d'informations"
                              : "Product enquiry"
                          } - ${product.name}`
                        )}`}
                        className="mt-6 inline-flex items-center gap-3 text-sm font-bold text-blue-950 transition hover:text-amber-600"
                      >
                        {t.details}
                        <span aria-hidden="true">→</span>
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>


        {lightboxImage && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/90 p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={language === "FR" ? "Photo agrandie" : "Enlarged photo"}
            onClick={() => setLightboxImage(null)}
            onKeyDown={(event) => {
              if (event.key === "Escape") setLightboxImage(null);
            }}
            tabIndex={-1}
          >
            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              className="absolute right-4 top-4 z-10 rounded-full bg-white px-4 py-2 text-2xl font-bold text-blue-950 shadow transition hover:bg-amber-300"
              aria-label={language === "FR" ? "Fermer la photo agrandie" : "Close enlarged photo"}
            >
              ×
            </button>
            <img
              src={lightboxImage.src}
              alt={lightboxImage.alt}
              className="max-h-[90vh] max-w-full rounded-lg object-contain shadow-2xl"
              onClick={(event) => event.stopPropagation()}
            />
          </div>
        )}

        {/* ENGAGEMENTS */}
        <section id="engagements" className="py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-bold tracking-[0.25em] text-amber-600">
                {t.commitmentsLabel}
              </p>
              <h2 className="mt-4 text-3xl font-bold text-blue-950 sm:text-4xl">
                {t.commitmentsTitle}
              </h2>
              <div className="mx-auto mt-6 h-1 w-16 bg-amber-400" />
            </div>

            <div className="mt-14 grid gap-8 md:grid-cols-3">
              {commitments.map((item) => (
                <article
                  key={item.number}
                  className="border-t-2 border-slate-200 pt-7 transition hover:border-amber-400"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-light text-amber-500">
                      {item.icon}
                    </span>
                    <span className="text-xs font-bold tracking-widest text-slate-400">
                      {item.number}
                    </span>
                  </div>
                  <h3 className="mt-6 text-lg font-bold text-blue-950">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section className="bg-blue-950 py-20 sm:py-24">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 lg:flex-row lg:items-center lg:px-8">
            <div className="max-w-3xl">
              <p className="text-xs font-bold tracking-[0.25em] text-amber-400">
                PREMIUM WORLD SERVICES
              </p>
              <h2 className="mt-5 text-3xl font-bold leading-tight text-white sm:text-4xl">
                {t.ctaTitle}
              </h2>
              <p className="mt-5 max-w-2xl leading-8 text-slate-300">
                {t.ctaDescription}
              </p>
            </div>
            <a
              href={`mailto:${email}?subject=${encodeURIComponent(
                language === "FR"
                  ? "Demande commerciale - Produits agricoles"
                  : "Business enquiry - Agricultural products"
              )}`}
              className="inline-flex shrink-0 items-center gap-3 bg-amber-400 px-7 py-4 text-sm font-bold text-blue-950 transition hover:bg-amber-300"
            >
              {t.ctaButton}
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-slate-950 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-3 lg:px-8">
          <div>
            <a href="#accueil" className="inline-flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center bg-blue-900 font-bold text-amber-400">
                <img
                  src="/images/PWS.png"
                  alt="Premium World Services"
                />
              </div>
               

              <div>
                <p className="text-sm font-bold tracking-wider">
                  PREMIUM WORLD
                </p>
                <p className="text-xs tracking-[0.2em] text-slate-400">
                  SERVICES
                </p>
              </div>
            </a>
            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-400">
              {t.footerDescription}
            </p>
          </div>

          <div>
            <h3 className="font-bold">{t.navigation}</h3>
            <div className="mt-5 flex flex-col items-start gap-3 text-sm text-slate-400">
              <Link to="/" className="transition hover:text-amber-400">
                {t.home}
              </Link>
              <Link to="/about" className="transition hover:text-amber-400">
                {t.about}
              </Link>
              <Link to="/products" className="transition hover:text-amber-400">
                {t.products}
              </Link>
              <Link to="/services" className="transition hover:text-amber-400">
                {t.services}
              </Link>
              <Link to="/contact" className="transition hover:text-amber-400">
                {t.contact}
              </Link>
            </div>
          </div>

          <div>
            <h3 className="font-bold">{t.contactUs}</h3>
            <p className="mt-5 text-sm leading-7 text-slate-400">
              {t.location}
            </p>
            <a
              href={`mailto:${email}`}
              className="mt-3 inline-block break-all text-sm text-slate-400 transition hover:text-amber-400"
            >
              {email}
            </a>
          </div>
        </div>

        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between lg:px-8">
            <p>
              © {new Date().getFullYear()} Premium World Services.{" "}
              {t.copyright}
            </p>
            <p>{t.footerProducts}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
