import { notFound } from "next/navigation";

// Bu rota yalnızca 404 üretir; anlık kabuk doğrulamasına gerek yok.
export const instant = false;

/** /es altındaki eşleşmeyen adresler İspanyolca 404 sayfasını (es/not-found.tsx) gösterir. */
export default function Missing() {
  notFound();
}
