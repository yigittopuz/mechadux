import { Building2, Handshake, Mail, ShieldCheck, type LucideIcon } from "lucide-react";
import { path, type Locale } from "@/i18n/config";
import { getSectors, sectorHref } from "./sectors";
import { getSolutions, solutionHref } from "./solutions";
import { LEGAL_DOCS, legalHref } from "./legal";

export type NavItem = { href: string; label: string; desc?: string; Icon?: LucideIcon };
export type NavGroup = { id: string; label: string; href: string; items?: NavItem[]; all?: string };

/** Kurumsal sayfadaki veri güvenliği bölümünün çapası; ana sayfa ve menü de bunu kullanır. */
export const SECURITY_ANCHOR: Record<Locale, string> = {
  tr: "veri-guvenligi",
  en: "data-security",
  de: "datensicherheit",
  fr: "securite-des-donnees",
  it: "sicurezza-dei-dati",
  es: "seguridad-de-datos",
};

type NavText = {
  about: string;
  aboutDesc: string;
  security: string;
  securityDesc: string;
  partners: string;
  partnersDesc: string;
  contact: string;
  contactDesc: string;
  solutions: string;
  allSolutions: string;
  industries: string;
  allIndustries: string;
  regulation: string;
  packages: string;
  company: string;
};

// TODO: DE/FR/IT/ES metinleri anadil kontrolünden geçirilecek.
const NAV_TEXT: Record<Locale, NavText> = {
  tr: {
    about: "Hakkımızda",
    aboutDesc: "Mechadux'u ve çalışma ilkelerimizi tanıyın.",
    security: "Veri Güvenliği",
    securityDesc: "AB'de barındırma, onay kilidi ve veri taşınabilirliği.",
    partners: "Çözüm Ortaklığı",
    partnersDesc: "CE danışmanları ve makine emniyeti uzmanları için program.",
    contact: "İletişim",
    contactDesc: "Demo talebi, teklif ve genel sorular.",
    solutions: "Çözümler",
    allSolutions: "Tüm çözümler",
    industries: "Sektörler",
    allIndustries: "Tüm sektörler",
    regulation: "2027 Mevzuatı",
    packages: "Paketler",
    company: "Kurumsal",
  },
  en: {
    about: "About us",
    aboutDesc: "Get to know Mechadux and how we work.",
    security: "Data Security",
    securityDesc: "EU hosting, approval lock and data portability.",
    partners: "Partner Program",
    partnersDesc: "A program for CE consultants and machinery safety experts.",
    contact: "Contact",
    contactDesc: "Demo requests, quotes and general questions.",
    solutions: "Solutions",
    allSolutions: "All solutions",
    industries: "Industries",
    allIndustries: "All industries",
    regulation: "2027 Regulation",
    packages: "Packages",
    company: "Company",
  },
  de: {
    about: "Über uns",
    aboutDesc: "Lernen Sie Mechadux und unsere Arbeitsweise kennen.",
    security: "Datensicherheit",
    securityDesc: "Hosting in der EU, Freigabesperre und Daten­portabilität.",
    partners: "Partnerprogramm",
    partnersDesc: "Ein Programm für CE-Berater und Experten für Maschinen­sicherheit.",
    contact: "Kontakt",
    contactDesc: "Demo-Anfragen, Angebote und allgemeine Fragen.",
    solutions: "Lösungen",
    allSolutions: "Alle Lösungen",
    industries: "Branchen",
    allIndustries: "Alle Branchen",
    regulation: "Verordnung 2027",
    packages: "Pakete",
    company: "Unternehmen",
  },
  fr: {
    about: "À propos",
    aboutDesc: "Découvrez Mechadux et notre manière de travailler.",
    security: "Sécurité des données",
    securityDesc: "Hébergement dans l’UE, verrou d’approbation et portabilité des données.",
    partners: "Programme partenaires",
    partnersDesc: "Un programme pour les consultants CE et les experts en sécurité des machines.",
    contact: "Contact",
    contactDesc: "Demandes de démo, devis et questions générales.",
    solutions: "Solutions",
    allSolutions: "Toutes les solutions",
    industries: "Secteurs",
    allIndustries: "Tous les secteurs",
    regulation: "Règlement 2027",
    packages: "Offres",
    company: "Entreprise",
  },
  it: {
    about: "Chi siamo",
    aboutDesc: "Scoprite Mechadux e il nostro modo di lavorare.",
    security: "Sicurezza dei dati",
    securityDesc: "Hosting nell’UE, blocco di approvazione e portabilità dei dati.",
    partners: "Programma partner",
    partnersDesc: "Un programma per consulenti CE ed esperti di sicurezza delle macchine.",
    contact: "Contatti",
    contactDesc: "Richieste di demo, preventivi e domande generali.",
    solutions: "Soluzioni",
    allSolutions: "Tutte le soluzioni",
    industries: "Settori",
    allIndustries: "Tutti i settori",
    regulation: "Regolamento 2027",
    packages: "Pacchetti",
    company: "Azienda",
  },
  es: {
    about: "Quiénes somos",
    aboutDesc: "Conozca Mechadux y nuestra forma de trabajar.",
    security: "Seguridad de datos",
    securityDesc: "Alojamiento en la UE, bloqueo de aprobación y portabilidad de datos.",
    partners: "Programa de socios",
    partnersDesc: "Un programa para consultores CE y expertos en seguridad de máquinas.",
    contact: "Contacto",
    contactDesc: "Solicitudes de demo, presupuestos y consultas generales.",
    solutions: "Soluciones",
    allSolutions: "Todas las soluciones",
    industries: "Sectores",
    allIndustries: "Todos los sectores",
    regulation: "Reglamento 2027",
    packages: "Paquetes",
    company: "Empresa",
  },
};

export function getCorporateLinks(l: Locale): NavItem[] {
  const t = NAV_TEXT[l];
  return [
    { href: path("company", l), label: t.about, desc: t.aboutDesc, Icon: Building2 },
    {
      href: path("company", l, undefined, SECURITY_ANCHOR[l]),
      label: t.security,
      desc: t.securityDesc,
      Icon: ShieldCheck,
    },
    { href: path("partners", l), label: t.partners, desc: t.partnersDesc, Icon: Handshake },
    { href: path("contact", l), label: t.contact, desc: t.contactDesc, Icon: Mail },
  ];
}

export function getNav(l: Locale): NavGroup[] {
  const t = NAV_TEXT[l];
  return [
    {
      id: "solutions",
      label: t.solutions,
      href: path("solutions", l),
      all: t.allSolutions,
      items: getSolutions(l).map((s) => ({ href: solutionHref(l, s), label: s.name, desc: s.summary, Icon: s.Icon })),
    },
    {
      id: "industries",
      label: t.industries,
      href: path("industries", l),
      all: t.allIndustries,
      items: getSectors(l).map((s) => ({ href: sectorHref(l, s), label: s.name, desc: s.summary, Icon: s.Icon })),
    },
    { id: "regulation", label: t.regulation, href: path("regulation", l) },
    { id: "packages", label: t.packages, href: path("packages", l) },
    { id: "company", label: t.company, href: path("company", l), items: getCorporateLinks(l) },
  ];
}

export function getLegalLinks(l: Locale) {
  return LEGAL_DOCS[l].map((d) => ({ href: legalHref(l, d.slug), label: d.title }));
}
