import { SearchPage } from "@/screens/movies/search-page";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ query?: string | string[] }>;
}) {
  const { query } = await searchParams;
  const normalizedQuery = typeof query === "string" ? query.trim() : "";

  return <SearchPage key={normalizedQuery} normalizedQuery={normalizedQuery} />;
}
