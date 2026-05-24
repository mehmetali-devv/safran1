import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Safran | Premium Kuruyemiş - Doğadan Sofranıza",
  description:
    "Safran kuruyemiş, taptaze ve doğal lezzetleriyle en kaliteli fındık, fıstık, badem, kaju ve daha birçok kuruyemiş çeşidini sunar. CarrefourSA tezgahlarımızda da bulabilirsiniz.",
  openGraph: {
    title: "Safran | Premium Kuruyemiş - Doğadan Sofranıza",
    description:
      "Safran kuruyemiş, taptaze ve doğal lezzetleriyle en kaliteli fındık, fıstık, badem, kaju ve daha birçok kuruyemiş çeşidini sunar.",
    url: "https://safrankuruyemis.com",
    siteName: "Safran Premium Kuruyemiş",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}
