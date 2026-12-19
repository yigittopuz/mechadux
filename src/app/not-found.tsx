import { Container } from "@/components/layout/container";
import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <Container className="py-24 md:py-32">
      <p className="eyebrow">404</p>
      <h1 className="mt-3 text-[32px] sm:text-[40px]">Aradığınız sayfa bulunamadı</h1>
      <p className="mt-4 max-w-[36rem] text-[17px] text-fg-muted">
        Sayfa taşınmış veya kaldırılmış olabilir. Ana sayfadan devam edebilir ya da bizimle iletişime geçebilirsiniz.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <ButtonLink href="/">Ana sayfa</ButtonLink>
        <ButtonLink href="/iletisim" variant="secondary">
          İletişim
        </ButtonLink>
      </div>
    </Container>
  );
}
