/**
 * Site geneli sabitler.
 * TODO: WHATSAPP_NUMBER gerçek iş hattıyla değiştirilecek (ülke kodu dahil, + ve boşluk olmadan).
 */
export const WHATSAPP_NUMBER = "905000000000";

export const REGULATION = {
  code: "2023/1230/AB",
  effective: "2027-01-20T00:00:00+01:00",
  effectiveLabel: "20 OCAK 2027",
} as const;

export function whatsappLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const DEMO_MESSAGE =
  "Merhaba, Mechadux demosu istiyorum. Makinemizin kılavuzunu/ürün fotoğrafını göndereceğim.";

export const NAV_LINKS = [
  { href: "#platform", label: "Platform" },
  { href: "#uyum-2027", label: "2027 Uyum" },
  { href: "#sektorler", label: "Sektörler" },
  { href: "#paketler", label: "Paketler" },
] as const;
