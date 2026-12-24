import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/features/catalog/components/site-header";

export const metadata: Metadata = {
  title: "Dulces Pétalos",
  description: "Catálogo de productos de la floristería Dulces Pétalos",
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
