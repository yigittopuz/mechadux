import { notFound } from "next/navigation";

// Bu rota yalnızca 404 üretir; anlık kabuk doğrulamasına gerek yok.
export const instant = false;

/** /en altındaki eşleşmeyen adresler İngilizce 404 sayfasını (en/not-found.tsx) gösterir. */
export default function Missing() {
  notFound();
}
