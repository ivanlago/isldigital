import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://isl.digital"),
  title: { default: "ISL Digital | Desenvolvimento de Software", template: "%s | ISL Digital" },
  description: "Desenvolvimento de software em Salvador, com atendimento em todo o Brasil. Criamos sistemas personalizados, APIs e integrações e evoluímos softwares existentes.",
  openGraph: { type: "website", locale: "pt_BR", siteName: "ISL Digital" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
