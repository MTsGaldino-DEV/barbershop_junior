import type { Metadata, Viewport } from "next";
import { Archivo, Rye } from "next/font/google";
import { IconSprite } from "@/components/icons";
import "./globals.css";

// Rye é a letra "faroeste" da fachada e do logo (BARBERSHOP com esporas); Archivo segura o texto corrido.
const sans = Archivo({ variable: "--font-archivo", subsets: ["latin"], display: "swap" });
const display = Rye({ variable: "--font-rye", weight: "400", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "Barbershop Junior · Links",
  description: "Barbearia de cortes personalizados em Governador Valadares/MG, desde 2020. Agende seu horário online.",
};

export const viewport: Viewport = { themeColor: "#0b0a09" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${sans.variable} ${display.variable}`}>
      <body>
        <IconSprite />
        {children}
      </body>
    </html>
  );
}
