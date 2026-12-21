import { notFound } from "next/navigation";

// Bu rota yalnızca 404 üretir; anlık kabuk doğrulamasına gerek yok.
export const instant = false;

/** /fr altındaki eşleşmeyen adresler Fransızca 404 sayfasını (fr/not-found.tsx) gösterir. */
export default function Missing() {
  notFound();
}
