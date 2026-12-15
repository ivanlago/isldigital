import { redirect } from "next/navigation";

export default async function QuotePage({ searchParams }: { searchParams: Promise<{ solucao?: string | string[] }> }) {
  const { solucao } = await searchParams;
  const value = typeof solucao === "string" ? `?solucao=${encodeURIComponent(solucao)}` : "";
  redirect(`/${value}#orcamento`);
}
