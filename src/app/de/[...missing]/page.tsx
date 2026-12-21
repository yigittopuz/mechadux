import { notFound } from "next/navigation";

// Bu rota yalnızca 404 üretir; anlık kabuk doğrulamasına gerek yok.
export const instant = false;

/** /de altındaki eşleşmeyen adresler Almanca 404 sayfasını (de/not-found.tsx) gösterir. */
export default function Missing() {
  notFound();
}
