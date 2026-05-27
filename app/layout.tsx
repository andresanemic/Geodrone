import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Geodrone Chile — Levantamientos Topográficos y Video Aéreo Profesional",
  description:
    "Servicios profesionales de dron en Chile: curvas de nivel, loteos y parcelaciones, videos promocionales aéreos. Precisión RTK ±2 cm. Cobertura nacional.",
  keywords: [
    "dron Chile", "levantamiento topográfico", "curvas de nivel", "loteos parcelaciones",
    "video aéreo", "fotogrametría", "RTK", "geodesia", "topografía dron"
  ],
  openGraph: {
    title: "Geodrone Chile — Precisión Aérea para tu Terreno",
    description: "Levantamientos topográficos, loteos y video aéreo 4K con tecnología de dron. Todo Chile.",
    locale: "es_CL",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${manrope.variable} h-full`}>
      <body className="min-h-full flex flex-col antialiased font-sans">{children}</body>
    </html>
  );
}
