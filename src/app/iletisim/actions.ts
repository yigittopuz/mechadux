"use server";

/**
 * İletişim formu gönderimi.
 * CONTACT_WEBHOOK_URL ortam değişkeni tanımlıysa form verisi JSON olarak oraya POST edilir
 * (ör. e-posta servisi, CRM, Make/Zapier, Slack). Tanımlı değilse ziyaretçiye alternatif kanallar gösterilir.
 * TODO: Yayın öncesi CONTACT_WEBHOOK_URL tanımlanmalı.
 */

export type ContactField = "name" | "company" | "email" | "phone" | "sector" | "package" | "message" | "consent";

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<ContactField, string>>;
  values?: Partial<Record<ContactField, string>>;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function submitContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const get = (k: ContactField) => String(formData.get(k) ?? "").trim().slice(0, 2000);
  const values = {
    name: get("name"),
    company: get("company"),
    email: get("email"),
    phone: get("phone"),
    sector: get("sector"),
    package: get("package"),
    message: get("message"),
  };

  // Bot tuzağı: görünmez alan doluysa sessizce başarılı say
  if (String(formData.get("website") ?? "") !== "") return { status: "success" };

  const errors: ContactState["errors"] = {};
  if (values.name.length < 2) errors.name = "Ad soyad girin.";
  if (values.company.length < 2) errors.company = "Firma adını girin.";
  if (!EMAIL_RE.test(values.email)) errors.email = "Geçerli bir e-posta adresi girin.";
  if (formData.get("consent") !== "on") errors.consent = "Devam etmek için aydınlatma metnini onaylayın.";

  if (Object.keys(errors).length > 0) {
    return { status: "error", message: "Lütfen işaretli alanları kontrol edin.", errors, values };
  }

  const url = process.env.CONTACT_WEBHOOK_URL;
  if (!url) {
    return {
      status: "error",
      message: "Form şu anda çevrim dışı. Lütfen WhatsApp üzerinden veya telefonla bize ulaşın.",
      values,
    };
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...values, source: "mechadux.com/iletisim", at: new Date().toISOString() }),
    });
    if (!res.ok) throw new Error(String(res.status));
  } catch {
    return {
      status: "error",
      message: "Mesajınız iletilemedi. Lütfen birkaç dakika sonra tekrar deneyin veya WhatsApp üzerinden yazın.",
      values,
    };
  }

  return { status: "success" };
}
