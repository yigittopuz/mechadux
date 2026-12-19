"use client";

import { CircleAlert, CircleCheck } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useActionState } from "react";
import { submitContact, type ContactField, type ContactState } from "@/app/iletisim/actions";
import { Button } from "@/components/ui/button";
import { PACKAGES, getPackage } from "@/content/packages";
import { SECTORS } from "@/content/sectors";
import { cn } from "@/lib/cn";

const input =
  "mt-1.5 block w-full rounded-[5px] border border-line bg-surface px-3.5 py-2.5 text-[15.5px] text-fg outline-none transition-colors duration-200 placeholder:text-fg-muted/60 focus:border-accent focus-visible:outline-none aria-[invalid=true]:border-danger";

function Field({
  id,
  label,
  optional,
  error,
  children,
  className,
}: {
  id: ContactField;
  label: string;
  optional?: boolean;
  error?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="text-[14.5px] font-medium text-fg">
        {label}
        {optional && <span className="font-normal text-fg-muted"> (isteğe bağlı)</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-[13.5px] text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

export function ContactForm({ defaultPackage }: { defaultPackage?: string }) {
  const [state, action, pending] = useActionState<ContactState, FormData>(submitContact, { status: "idle" });
  const e = state.errors ?? {};
  const v = state.values ?? {};
  const aria = (k: ContactField) =>
    e[k] ? { "aria-invalid": true as const, "aria-describedby": `${k}-error` } : {};

  if (state.status === "success") {
    return (
      <div role="status" className="rounded-lg border border-line bg-surface p-8">
        <CircleCheck className="size-7 text-ok" strokeWidth={1.5} />
        <h2 className="mt-5 text-[24px]">Talebiniz alındı</h2>
        <p className="mt-3 text-[16px] leading-relaxed text-fg-muted">
          Ekibimiz bir iş günü içinde sizinle iletişime geçecek. Kılavuz PDF&apos;inizi veya ürün fotoğraflarınızı bu arada
          WhatsApp üzerinden de iletebilirsiniz.
        </p>
      </div>
    );
  }

  return (
    <form action={action} noValidate className="rounded-lg border border-line bg-surface p-6 md:p-8">
      {state.status === "error" && state.message && (
        <p role="alert" className="mb-6 flex gap-3 rounded-md border border-danger/25 bg-danger/[0.05] p-4 text-[14.5px] text-[#b91c1c]">
          <CircleAlert className="mt-0.5 size-4 shrink-0" strokeWidth={1.5} />
          {state.message}
        </p>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Ad soyad" error={e.name}>
          <input id="name" name="name" autoComplete="name" defaultValue={v.name} className={input} {...aria("name")} />
        </Field>
        <Field id="company" label="Firma" error={e.company}>
          <input id="company" name="company" autoComplete="organization" defaultValue={v.company} className={input} {...aria("company")} />
        </Field>
        <Field id="email" label="Kurumsal e-posta" error={e.email}>
          <input id="email" name="email" type="email" autoComplete="email" defaultValue={v.email} className={input} {...aria("email")} />
        </Field>
        <Field id="phone" label="Telefon" optional>
          <input id="phone" name="phone" type="tel" autoComplete="tel" defaultValue={v.phone} className={input} />
        </Field>
        <Field id="sector" label="Sektör" optional>
          <select id="sector" name="sector" defaultValue={v.sector ?? ""} className={input}>
            <option value="">Seçin</option>
            {SECTORS.map((s) => (
              <option key={s.slug} value={s.name}>
                {s.name}
              </option>
            ))}
            <option value="Diğer">Diğer</option>
          </select>
        </Field>
        <Field id="package" label="İlgilendiğiniz paket" optional>
          <select id="package" name="package" defaultValue={v.package ?? defaultPackage ?? ""} className={input}>
            <option value="">Henüz karar vermedim</option>
            {PACKAGES.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </Field>
        <Field id="message" label="Mesajınız" optional className="sm:col-span-2">
          <textarea
            id="message"
            name="message"
            rows={5}
            defaultValue={v.message}
            placeholder="Ürün sayısı, hedef pazarlar, mevcut kılavuz formatı gibi bilgiler süreci hızlandırır."
            className={cn(input, "resize-y")}
          />
        </Field>
      </div>

      {/* Bot tuzağı */}
      <div aria-hidden className="absolute -left-[9999px]">
        <label htmlFor="website">Web sitesi</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="mt-6">
        <label className="flex gap-3 text-[14.5px] leading-relaxed text-fg-muted">
          <input
            type="checkbox"
            name="consent"
            className="mt-1 size-4 shrink-0 accent-accent"
            {...(e.consent ? { "aria-invalid": true, "aria-describedby": "consent-error" } : {})}
          />
          <span>
            Kişisel verilerimin talebimin yanıtlanması amacıyla işlenmesine ilişkin{" "}
            <Link href="/yasal/kvkk" className="text-accent underline underline-offset-2">
              KVKK Aydınlatma Metni
            </Link>
            &apos;ni okudum.
          </span>
        </label>
        {e.consent && (
          <p id="consent-error" className="mt-1.5 text-[13.5px] text-danger">
            {e.consent}
          </p>
        )}
      </div>

      <Button type="submit" size="lg" disabled={pending} className="mt-7 w-full sm:w-auto">
        {pending ? "Gönderiliyor…" : "Talebi gönderin"}
      </Button>
    </form>
  );
}

/** ?paket=... sorgu parametresiyle paket ön seçimi (Suspense içinde kullanılır). */
export function ContactFormWithParams() {
  const paket = useSearchParams().get("paket");
  return <ContactForm defaultPackage={paket && getPackage(paket) ? paket : undefined} />;
}
