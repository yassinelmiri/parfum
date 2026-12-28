import type { Metadata } from "next";
import "./globals.css";
import "./arovia-catalog.css";
import "./admin/admin.css";

export const metadata: Metadata = {
  title: "Riheti — Maison de Parfum",
  description: "Découvrez une sélection de parfums pour elle, lui et tous les styles. Commandez directement sur WhatsApp.",
  applicationName: "Riheti Parfum",
  icons: { icon: "/icon.svg", shortcut: "/icon.svg" }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}