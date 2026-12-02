import type { Metadata } from "next";
import Script from "next/script";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { ReactNode } from "react";
import { Footer } from "@/components/core/footer";
import { Header } from "@/components/core/header";
import { Analytics } from "@vercel/analytics/next";
import { getMessages, getLocale, getTimeZone } from "next-intl/server";
import { IntlProvider } from "@/components/providers/intl-provider";
import { Toaster } from "sonner";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Gadiego Nogueira | Desenvolvimento de Sites",
  description:
    "Desenvolvimento de sites profissionais, landing pages, portfólios, catálogos e sistemas web personalizados em Conquista – MG e atendimento remoto.",
  metadataBase: new URL("https://www.gadiegon.com"),
  openGraph: {
    title: "Gadiego Nogueira | Desenvolvimento de Sites",
    description:
      "Criação de sites e projetos web personalizados. Veja os projetos e solicite um orçamento.",
    url: "https://www.gadiegon.com",
    siteName: "gadiegon.com",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Gadiego Nogueira | Desenvolvimento de Sites",
      },
    ],
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gadiego Nogueira | Desenvolvimento de Sites",
    description:
      "Criação de sites, landing pages, portfólios e sistemas web personalizados.",
    images: ["/og-image.png"],
  },
};

export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  const storedLang =
    typeof window !== "undefined" ? localStorage.getItem("language") : null;

  const locale = storedLang || (await getLocale());
  const messages = await getMessages();
  const timeZone = await getTimeZone();

  return (
    <html lang={locale} suppressHydrationWarning>
      <body className={`${inter.variable} antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <IntlProvider locale={locale} messages={messages} timeZone={timeZone}>
            <Header />

            {children}

            <Footer />
            <Toaster richColors position="bottom-right" />
            <Analytics />
            {process.env.NEXT_PUBLIC_META_PIXEL ? (
            <Script
              id="meta-pixel"
              strategy="afterInteractive"
              dangerouslySetInnerHTML={{
                __html: `
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '${process.env.NEXT_PUBLIC_META_PIXEL}');
              fbq('track', 'PageView');
              `,
              }}
            />
            ) : null}
            <Script
              id="structured-data"
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                  "@context": "https://schema.org",
                  "@graph": [
                    {
                      "@type": "Person",
                      "@id": "https://www.gadiegon.com/#person",
                      name: "Gadiego Nogueira",
                      url: "https://www.gadiegon.com",
                      jobTitle: "Desenvolvedor de sites",
                      address: {
                        "@type": "PostalAddress",
                        addressLocality: "Conquista",
                        addressRegion: "MG",
                        addressCountry: "BR",
                      },
                      sameAs: [
                        "https://github.com/GadiegoN",
                        "https://linkedin.com/in/gadiegon",
                      ],
                    },
                    {
                      "@type": "ProfessionalService",
                      "@id": "https://www.gadiegon.com/#service",
                      name: "Gadiego Nogueira — Desenvolvimento de Sites",
                      url: "https://www.gadiegon.com",
                      areaServed: "Brasil",
                      serviceType: "Desenvolvimento de sites",
                      provider: {
                        "@id": "https://www.gadiegon.com/#person",
                      },
                    },
                  ],
                }),
              }}
            />
          </IntlProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
