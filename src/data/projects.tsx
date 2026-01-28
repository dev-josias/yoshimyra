import {
  Book,
  Heart,
  HousePlus,
  Keyboard,
  MessageCircle,
  Music,
  Panda,
  Tv,
} from "lucide-react";

export const projects = [
  {
    name: "Académie d'Honneur",
    description: {
      fr: "Plateforme digitale pour la communauté de l'Académie d'Honneur à Tanger et à Rabat. Ce projet vise à digitaliser et à améliorer diverses activités de l'église, notamment les cours d'Académie, la gestion des membres (Recensement) et la communication générale.",
      en: "A comprehensive digital platform designed for the Vases d'Honneur church community in Tanger and Rabat. This project aims to digitize and enhance various church activities, including educational courses (Académie), member management (Recensement), and general communication.",
    },
    url: "https://play.google.com/store/apps/details?id=com.ahroyaute&pli=1",
    websiteUrl: "https://vasesdhonneurrabat.org",
    type: "Mobile App & Web Platform",
    icon: <Book />,
  },
  {
    name: "BeatPoket",
    description: {
      fr: "Application iOS de séparation de stems musicales en temps réel. Séparez n'importe quelle chanson en voix, batterie, basse et instruments instantanément.",
      en: "iOS app for real-time music stem separation. Instantly separate any song into vocals, drums, bass, and instruments.",
    },
    url: "https://apps.apple.com/us/app/beatpoket/id6749765328",
    websiteUrl: "https://beatpoket.com",
    type: "Mobile App",
    icon: <Music />,
  },
  {
    name: "DND Ecotourism",
    description: {
      fr: "Site web moderne et multilingue pour D&D Ecotourism & Real Estate, présentant les projets de développement durable dans la région de l'Algarve en Portugal. Cette application web full-stack démontre les capacités avancées de Next.js et TypeScript à travers une architecture scalable et prête à la production.",
      en: "A modern, multilingual corporate website built for D&D Ecotourism & Real Estate, showcasing sustainable development projects in the Algarve region of Portugal. This full-stack web application demonstrates advanced Next.js and TypeScript capabilities through a production-ready, scalable architecture.",
    },
    url: "https://dndecotourism.com/",
    websiteUrl: "https://dndecotourism.com/",
    type: "Web Platform",
    icon: <HousePlus />,
  },
  {
    name: "Mozahik",
    description: {
      fr: "Plateforme de rencontres avec reconnaissance faciale en direct et messagerie temps réel.",
      en: "Dating platform with live facial recognition and real-time messaging.",
    },
    url: "https://mozahik.com",
    type: "Web Platform",
    icon: <Heart />,
  },
  {
    name: "CtrlKeyboard",
    description: {
      fr: "Clavier Android intelligent avec commandes vocales pour écrire, corriger, copier, coller…",
      en: "Smart Android keyboard with voice commands for typing, correcting, copying, pasting…",
    },
    url: "https://play.google.com/store/apps/details?id=com.mimshak.ctrlkeyboard",
    type: "Mobile App",
    icon: <Keyboard />,
  },
  {
    name: "DomusAdvisor",
    description: {
      fr: "Plateforme immobilière pour maisons modulaires haut de gamme. Site multilingue.",
      en: "Real estate platform for high-end modular homes. Multilingual site.",
    },
    url: "https://www.domusadvisor.immo",
    type: "Web Platform",
    icon: <HousePlus />,
  },
  {
    name: "Panda House",
    description: {
      fr: "Plateforme immobilière suisse moderne, responsive et optimisée mobile.",
      en: "Modern Swiss real estate platform, responsive and mobile-optimized.",
    },
    url: "https://www.panda-house.ch/",
    type: "Web Platform",
    icon: <Panda />,
  },
  {
    name: "DR Media",
    description: {
      fr: "Site web professionnel pour services médiatiques et de communication.",
      en: "Professional website for media and communication services.",
    },
    url: "https://dr-media.ch",
    type: "Web Platform",
    icon: <Tv />,
  },
  {
    name: "Love2",
    description: {
      fr: "Application mobile de communication 1-to-1 avec appels vidéo/audio et messages sécurisés.",
      en: "1-to-1 mobile communication app with video/audio calls and secure messaging.",
    },
    url: "https://play.google.com/store/apps/details?id=com.app.love2",
    type: "Mobile App",
    icon: <MessageCircle />,
  },
];
