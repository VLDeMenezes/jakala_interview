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
        <SiteHeader />
        {children}
      </body>
    </html>
  );
}
