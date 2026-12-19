"use client"; // Hata sınırında da kullanıldığı için istemci bileşeni

import { useEffect } from "react";
import { Container } from "@/components/layout/container";
import { Button, ButtonLink } from "@/components/ui/button";
import { path, type Locale } from "@/i18n/config";
import { UI } from "@/i18n/ui";

export function NotFoundView({ locale: l }: { locale: Locale }) {
  const t = UI[l];
  return (
    <Container className="py-24 md:py-32">
      {/* İstemcide çizilen 404'te sekme başlığı (React 19 <title>'ı head'e taşır) */}
      <title>{`404 | Mechadux`}</title>
      <p className="eyebrow">{t.notFoundEyebrow}</p>
      <h1 className="mt-3 text-[32px] sm:text-[40px]">{t.notFoundTitle}</h1>
      <p className="mt-4 max-w-[36rem] text-[17px] text-fg-muted">{t.notFoundText}</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <ButtonLink href={path("home", l)}>{t.home}</ButtonLink>
        <ButtonLink href={path("contact", l)} variant="secondary">
          {t.contact}
        </ButtonLink>
      </div>
    </Container>
  );
}

export function ErrorView({ locale: l, error, retry }: { locale: Locale; error: unknown; retry: () => void }) {
  const t = UI[l];
  useEffect(() => {
    // TODO: Hata izleme servisi eklenirse burada raporlanır
    console.error(error);
  }, [error]);
  return (
    <Container className="py-24 md:py-32">
      <p className="eyebrow">{t.errorEyebrow}</p>
      <h1 className="mt-3 text-[32px] sm:text-[40px]">{t.errorTitle}</h1>
      <p className="mt-4 max-w-[36rem] text-[17px] text-fg-muted">{t.errorText}</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button onClick={() => retry()}>{t.retry}</Button>
        <ButtonLink href={path("home", l)} variant="secondary">
          {t.home}
        </ButtonLink>
      </div>
    </Container>
  );
}
