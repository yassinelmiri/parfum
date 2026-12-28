import type { Metadata } from "next";
import Storefront from "@/components/storefront";

export const metadata: Metadata = {
  title: "Catalogue de Parfums — Tous nos parfums",
  description:
    "Parcourez le catalogue Riheti au Maroc : parfums pour homme, femme, orientaux et unisexes. Comparez les formats 20 ml, 30 ml et 50 ml et commandez directement.",
  alternates: { canonical: "/products" },
  openGraph: {
    title: "Tous les parfums Riheti — Catalogue",
    description:
      "Découvrez les parfums Riheti et trouvez votre fragrance préférée.",
    url: "/products",
    type: "website"
  }
};

export default function ProductsPage() {
  return <Storefront initialLocale="ar" catalogOnly />;
}
