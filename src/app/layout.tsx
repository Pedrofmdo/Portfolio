import type { Metadata, Viewport } from "next";
import { Archivo, Atkinson_Hyperlegible_Next, Martian_Mono } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { scriptPerfilInicial } from "@/components/perfil-script";
import "./globals.css";

const display = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--f-display", display: "swap" });
// Sem métricas de fallback publicadas para esta fonte; o Next avisa se tentar gerar.
const corpo = Atkinson_Hyperlegible_Next({
  subsets: ["latin"],
  variable: "--f-body",
  display: "swap",
  adjustFontFallback: false,
});
const mono = Martian_Mono({ subsets: ["latin"], axes: ["wdth"], variable: "--f-mono", display: "swap" });

const descricao =
  "Pedro Jorge Fernandes Medeiros: estudante de Ciência da Computação em João Pessoa, com estágios em desenvolvimento de software e suporte de TI. Projetos, experiência, certificados e currículos.";

export const metadata: Metadata = {
  title: {
    default: "Pedro Jorge Fernandes Medeiros · Desenvolvimento e Suporte de TI",
    template: "%s · Pedro J. F. Medeiros",
  },
  description: descricao,
  openGraph: {
    type: "website",
    locale: "pt_BR",
    title: "Pedro Jorge Fernandes Medeiros",
    description: descricao,
  },
};

export const viewport: Viewport = {
  themeColor: "#f3f5f8",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pt-BR"
      data-perfil="dev"
      suppressHydrationWarning
      className={`${display.variable} ${corpo.variable} ${mono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: scriptPerfilInicial }} />
      </head>
      <body>
        <a href="#conteudo" className="skip-link">
          Pular para o conteúdo
        </a>
        <Header />
        <main id="conteudo">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
