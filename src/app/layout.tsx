import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://isl.digital"),
  title: { default: "ISL Digital | Tecnologia que transforma negócios", template: "%s | ISL Digital" },
  description: "Engenharia de software em Salvador, com atendimento em todo o Brasil. Desenvolvemos websites, sistemas, SaaS e soluções com inteligência artificial.",
  openGraph: { type: "website", locale: "pt_BR", siteName: "ISL Digital" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
