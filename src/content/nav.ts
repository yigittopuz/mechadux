import { Building2, Handshake, Mail, ShieldCheck, type LucideIcon } from "lucide-react";
import { path, type Locale } from "@/i18n/config";
import { getSectors, sectorHref } from "./sectors";
import { getSolutions, solutionHref } from "./solutions";
import { LEGAL_DOCS, legalHref } from "./legal";

export type NavItem = { href: string; label: string; desc?: string; Icon?: LucideIcon };
export type NavGroup = { id: string; label: string; href: string; items?: NavItem[]; all?: string };

export function getCorporateLinks(l: Locale): NavItem[] {
  const en = l === "en";
  return [
    {
      href: path("company", l),
      label: en ? "About us" : "Hakkımızda",
      desc: en ? "Get to know Mechadux and how we work." : "Mechadux'u ve çalışma ilkelerimizi tanıyın.",
      Icon: Building2,
    },
    {
      href: path("company", l, undefined, en ? "data-security" : "veri-guvenligi"),
      label: en ? "Data Security" : "Veri Güvenliği",
      desc: en ? "EU hosting, approval lock and data portability." : "AB'de barındırma, onay kilidi ve veri taşınabilirliği.",
      Icon: ShieldCheck,
    },
    {
      href: path("partners", l),
      label: en ? "Partner Program" : "Çözüm Ortaklığı",
      desc: en ? "A program for CE consultants and machinery safety experts." : "CE danışmanları ve makine emniyeti uzmanları için program.",
      Icon: Handshake,
    },
    {
      href: path("contact", l),
      label: en ? "Contact" : "İletişim",
      desc: en ? "Demo requests, quotes and general questions." : "Demo talebi, teklif ve genel sorular.",
      Icon: Mail,
    },
  ];
}

export function getNav(l: Locale): NavGroup[] {
  const en = l === "en";
  return [
    {
      id: "solutions",
      label: en ? "Solutions" : "Çözümler",
      href: path("solutions", l),
      all: en ? "All solutions" : "Tüm çözümler",
      items: getSolutions(l).map((s) => ({ href: solutionHref(l, s), label: s.name, desc: s.summary, Icon: s.Icon })),
    },
    {
      id: "industries",
      label: en ? "Industries" : "Sektörler",
      href: path("industries", l),
      all: en ? "All industries" : "Tüm sektörler",
      items: getSectors(l).map((s) => ({ href: sectorHref(l, s), label: s.name, desc: s.summary, Icon: s.Icon })),
    },
    { id: "regulation", label: en ? "2027 Regulation" : "2027 Mevzuatı", href: path("regulation", l) },
    { id: "packages", label: en ? "Packages" : "Paketler", href: path("packages", l) },
    { id: "company", label: en ? "Company" : "Kurumsal", href: path("company", l), items: getCorporateLinks(l) },
  ];
}

export function getLegalLinks(l: Locale) {
  return LEGAL_DOCS[l].map((d) => ({ href: legalHref(l, d.slug), label: d.title }));
}
