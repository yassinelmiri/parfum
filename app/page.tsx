import { headers } from "next/headers";
import Storefront from "@/components/storefront";

export default async function Home() {
  const userAgent = (await headers()).get("user-agent") || "";
  const initialLocale = /iPhone|iPad|iPod/i.test(userAgent)
    ? "fr"
    : /Android/i.test(userAgent)
      ? "ar"
      : "ar";

  return <Storefront initialLocale={initialLocale} />;
}