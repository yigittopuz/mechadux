"use client"; // Hata sınırları istemci bileşeni olmalı

import { useEffect } from "react";
import { Container } from "@/components/layout/container";
import { Button, ButtonLink } from "@/components/ui/button";

export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    // TODO: Hata izleme servisi eklenirse burada raporlanır
    console.error(error);
  }, [error]);

  return (
    <Container className="py-24 md:py-32">
      <p className="eyebrow">Beklenmeyen bir hata</p>
      <h1 className="mt-3 text-[32px] sm:text-[40px]">Sayfa şu anda görüntülenemiyor</h1>
      <p className="mt-4 max-w-[36rem] text-[17px] text-fg-muted">
        Lütfen tekrar deneyin. Sorun devam ederse iletişim sayfasından bize ulaşabilirsiniz.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button onClick={() => retry()}>Tekrar deneyin</Button>
        <ButtonLink href="/" variant="secondary">
          Ana sayfa
        </ButtonLink>
      </div>
    </Container>
  );
}
