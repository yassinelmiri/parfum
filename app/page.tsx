import type { Metadata } from "next";
import { headers } from "next/headers";
import Storefront from "@/components/storefront";

export const metadata: Metadata = {
  title: "Parfums pour Femme et Homme au Maroc",
  description:
    "Explorez la collection Riheti : parfums boisés, floraux, orientaux et mixtes. Formats 20 ml, 30 ml et 50 ml à partir de 24 DH. Commande sur WhatsApp.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Riheti — Boutique de Parfums au Maroc",
    description:
      "Trouvez votre signature olfactive parmi nos parfums pour femme, homme et mixtes.",
    url: "/",
    type: "website"
  }
};

export default async function Home() {
  const userAgent = (await headers()).get("user-agent") || "";
  const initialLocale = /iPhone|iPad|iPod/i.test(userAgent)
    ? "fr"
    : /Android/i.test(userAgent)
      ? "ar"
      : "ar";

  return <Storefront initialLocale={initialLocale} />;
}
