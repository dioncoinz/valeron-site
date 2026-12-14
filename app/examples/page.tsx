import { redirect } from "next/navigation";
import { safeSearch } from "@/lib/analytics-policy";

export default async function ExamplesPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(await searchParams)) {
    if (typeof value === "string") query.set(key, value);
  }
  const safe = safeSearch(query).toString();
  redirect(`/solutions${safe ? `?${safe}` : ""}`);
}
