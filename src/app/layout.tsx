import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { seo } from "@/components/sites/lecypay/content";
import { CursorGlow } from "@/components/sites/lecypay/CursorGlow";
import { MotionProvider } from "@/components/sites/lecypay/MotionProvider";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

// [PREENCHER] domínio final: defina NEXT_PUBLIC_SITE_URL (ex.: https://www.lecypay.ao)
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: seo.title, template: `%s | Lecy Pay` },
  description: seo.description,
  keywords: seo.keywords,
  applicationName: "Lecy Pay",
  openGraph: {
    type: "website",
    locale: "pt_AO",
    siteName: "Lecy Pay",
    title: seo.title,
    description: seo.description,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: seo.title,
    description: seo.description,
  },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#0c0d0f",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-AO" className={`${jakarta.variable} antialiased`} suppressHydrationWarning>
      <head>
        {/* ativa as animações de revelação só quando há JavaScript (sem JS o conteúdo fica visível) */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('lp-js')" }} />
      </head>
      <body className="min-h-full flex flex-col overflow-x-clip">
        <MotionProvider>
          {children}
          <CursorGlow />
        </MotionProvider>
      </body>
    </html>
  );
}
