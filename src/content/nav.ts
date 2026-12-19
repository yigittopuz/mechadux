import { Building2, Handshake, Mail, ShieldCheck, type LucideIcon } from "lucide-react";
import { SECTORS, sectorHref } from "./sectors";
import { SOLUTIONS, solutionHref } from "./solutions";

export type NavItem = { href: string; label: string; desc?: string; Icon?: LucideIcon };
export type NavGroup = { id: string; label: string; href: string; items?: NavItem[]; all?: string };

export const CORPORATE_LINKS: NavItem[] = [
  { href: "/kurumsal", label: "Hakkımızda", desc: "Mechadux'u ve çalışma ilkelerimizi tanıyın.", Icon: Building2 },
  { href: "/kurumsal#veri-guvenligi", label: "Veri Güvenliği", desc: "AB'de barındırma, onay kilidi ve veri taşınabilirliği.", Icon: ShieldCheck },
  { href: "/cozum-ortakligi", label: "Çözüm Ortaklığı", desc: "CE danışmanları ve makine emniyeti uzmanları için program.", Icon: Handshake },
  { href: "/iletisim", label: "İletişim", desc: "Demo talebi, teklif ve genel sorular.", Icon: Mail },
];

export const NAV: NavGroup[] = [
  {
    id: "cozumler",
    label: "Çözümler",
    href: "/cozumler",
    all: "Tüm çözümler",
    items: SOLUTIONS.map((s) => ({ href: solutionHref(s.id), label: s.name, desc: s.summary, Icon: s.Icon })),
  },
  {
    id: "sektorler",
    label: "Sektörler",
    href: "/sektorler",
    all: "Tüm sektörler",
    items: SECTORS.map((s) => ({ href: sectorHref(s.slug), label: s.name, desc: s.summary, Icon: s.Icon })),
  },
  { id: "mevzuat", label: "2027 Mevzuatı", href: "/mevzuat-2027" },
  { id: "paketler", label: "Paketler", href: "/paketler" },
  { id: "kurumsal", label: "Kurumsal", href: "/kurumsal", items: CORPORATE_LINKS },
];

export const LEGAL_LINKS = [
  { href: "/yasal/kvkk", label: "KVKK Aydınlatma Metni" },
  { href: "/yasal/gizlilik", label: "Gizlilik Politikası" },
  { href: "/yasal/cerez", label: "Çerez Politikası" },
] as const;
