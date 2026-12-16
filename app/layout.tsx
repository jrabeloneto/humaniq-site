import type { Metadata } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import { contato, site } from "@/lib/site";
import "./globals.css";

const schibsted = Schibsted_Grotesk({
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
  variable: "--font-schibsted",
  display: "swap",
});

const descricao =
  "Consultoria completa em gestão de pessoas em Manaus, com soluções estratégicas e personalizadas que conectam desenvolvimento humano, eficiência organizacional e segurança jurídica. Há mais de 18 anos.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Humaniq Consultoria de RH · Manaus, Amazonas",
    template: "%s · Humaniq Consultoria de RH",
  },
  description: descricao,
  keywords: [
    "consultoria de RH Manaus",
    "gestão de pessoas",
    "recrutamento e seleção",
    "NR-1 riscos psicossociais",
    "mão de obra terceirizada",
    "desenvolvimento de lideranças",
    "Amazonas",
  ],
  authors: [{ name: site.nomeCompleto }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: site.url,
    siteName: site.nomeCompleto,
    title: "Humaniq · Expertise com mais de 18 anos em gestão de pessoas",
    description: descricao,
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Humaniq Consultoria de RH",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Humaniq · Expertise com mais de 18 anos em gestão de pessoas",
    description: descricao,
    images: ["/og.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.nomeCompleto,
  description: descricao,
  url: site.url,
  email: contato.emailAtendimento,
  telephone: "+55-92-98472-7761",
  areaServed: "Amazonas, Brasil",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Rua Rio Içá, 191, Sala 304, Nossa Senhora das Graças",
    addressLocality: "Manaus",
    addressRegion: "AM",
    postalCode: "69053-100",
    addressCountry: "BR",
  },
  founder: { "@type": "Person", name: "Marcela Viana", jobTitle: "CEO, Psicóloga" },
  sameAs: [contato.instagramUrl],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={schibsted.variable}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
