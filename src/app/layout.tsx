import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/features/catalog/components/site-header";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "Dulces Pétalos | Catálogo de flores",
    template: "%s | Dulces Pétalos",
  },
  description:
    "Descubre flores y plantas de Dulces Pétalos: cuidados, precios y detalles de cada especie.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_ES",
    siteName: "Dulces Pétalos",
    title: "Dulces Pétalos | Catálogo de flores",
    description: "Descubre flores y plantas de Dulces Pétalos.",
  },
  twitter: { card: "summary", title: "Dulces Pétalos | Catálogo de flores" },
  robots: { index: true, follow: true },
  icons: {
    icon: "/logo_dulces_petalos.svg",
    apple: "/logo_dulces_petalos.svg",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <a
          href="#main-content"
          className="sr-only z-50 rounded-xs bg-neutral-100 px-4 py-2 text-body-2 text-neutral-1000 focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Saltar al contenido principal
        </a>
        <SiteHeader />
        {children}
      </body>
    </html>
  );
}
