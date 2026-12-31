import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AviatorBot Angola",
  description:
    "Sistema inteligente de análise de sinais e previsões em tempo real para Aviator nas casas de apostas de Angola.",
  openGraph: {
    title: "AviatorBot Angola",
    description:
      "Sistema inteligente de análise de sinais e previsões em tempo real para Aviator nas casas de apostas de Angola.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AviatorBot Angola",
    description:
      "Sistema inteligente de análise de sinais e previsões em tempo real para Aviator nas casas de apostas de Angola.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-AO" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@600;700&family=JetBrains+Mono:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#090C12] text-[#F1F5F9] antialiased selection:bg-rose-600/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
