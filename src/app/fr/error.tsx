"use client"; // Hata sınırları istemci bileşeni olmalı

import { ErrorView } from "@/views/status";

export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  return <ErrorView locale="fr" error={error} retry={retry} />;
}
