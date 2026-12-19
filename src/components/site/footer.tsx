import { NAV_LINKS } from "@/lib/site";
import { Logo } from "./logo";

// TODO: Yasal sayfalar (KVKK, gizlilik, çerez) oluşturulunca href'ler güncellenecek.
const LEGAL = [
  { href: "#", label: "KVKK Aydınlatma Metni" },
  { href: "#", label: "Gizlilik Politikası" },
  { href: "#", label: "Çerez Politikası" },
] as const;

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto grid max-w-[1240px] gap-10 border-x border-ink-line px-5 py-14 md:grid-cols-12 md:px-8">
        <div className="md:col-span-5">
          <Logo tone="dark" className="h-6" />
          <p className="mt-5 max-w-[40ch] text-[14px] leading-relaxed text-white/55">
            2023/1230/AB uyumlu dijital ürün pasaportu: kalıcı QR, çok dilli kılavuz, kaynaklı AI
            teknik servis ve 1:1 WebAR.
          </p>
          <p className="label-mono mt-5 text-[10px] text-white/50">QR.MECHADUX.COM · AB SUNUCU · KVKK · GDPR</p>
        </div>

        <nav aria-label="Alt menü" className="grid grid-cols-2 gap-8 md:col-span-7 md:grid-cols-3">
          <div>
            <p className="label-mono text-[10px] text-white/50">PLATFORM</p>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-[14px] text-white/70 transition-colors duration-200 hover:text-white">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="label-mono text-[10px] text-white/50">İLETİŞİM</p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a href="#demo" className="text-[14px] text-white/70 transition-colors duration-200 hover:text-white">
                  Demo İste
                </a>
              </li>
              <li>
                <a href="#demo" className="text-[14px] text-white/70 transition-colors duration-200 hover:text-white">
                  Çözüm Ortaklığı
                </a>
              </li>
            </ul>
          </div>
          <div>
            <p className="label-mono text-[10px] text-white/50">YASAL</p>
            <ul className="mt-4 space-y-2.5">
              {LEGAL.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-[14px] text-white/70 transition-colors duration-200 hover:text-white">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </div>
      <div className="border-t border-ink-line">
        <div className="label-mono mx-auto flex max-w-[1240px] flex-col gap-2 border-x border-ink-line px-5 py-5 text-[10px] text-white/50 sm:flex-row sm:justify-between md:px-8">
          <span>© 2026 MECHADUX · TÜM HAKLARI SAKLIDIR</span>
          <span>MECHADUX.COM</span>
        </div>
      </div>
    </footer>
  );
}
