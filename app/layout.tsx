import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ATE Fire Protection | Passive Fire Protection Specialists — Colchester, Essex",
  description:
    "Accredited manufacturer and installer of passive fire protection since 1993. Fire stopping, fire doors, structural steel protection, ductwork and damper systems, and active fire curtains across the South East and nationwide.",
  openGraph: {
    title: "ATE Fire Protection | Passive Fire Protection Specialists",
    description:
      "Accredited manufacturer and installer of passive fire protection since 1993. Compliance-led fire stopping, structural steel protection, ductwork systems and fire curtains.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-GB">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Archivo:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-ink-900 font-sans antialiased">{children}</body>
    </html>
  );
}
