import { notFound } from "next/navigation";

// Bu rota yalnızca 404 üretir; anlık kabuk doğrulamasına gerek yok.
export const instant = false;

/** /it altındaki eşleşmeyen adresler İtalyanca 404 sayfasını (it/not-found.tsx) gösterir. */
export default function Missing() {
  notFound();
}
