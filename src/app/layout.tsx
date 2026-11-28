import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Letícia Akemi Ikemoto | Pixel Art & Game Dev",
  description: "Portfólio de Pixel Art, Sprites Top-Down e Desenvolvimento de Jogos.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="dark">
      <body className="bg-zinc-950 text-zinc-100 antialiased">
        {children}
      </body>
    </html>
  );
}