import type { NextRequest } from "next/server";
import { parsePage } from "@/utils/movies/parse-page";

export async function GET(
  request: NextRequest,
  context: RouteContext<"/api/tmdb/[category]/[resource]">,
) {
  const { category, resource } = await context.params;
  const popular = category === "movie" && resource === "popular";
  const search = category === "search" && resource === "movie";
  const detail = category === "movie" && /^[1-9]\d*$/.test(resource);
  if (!popular && !search && !detail) {
    return new Response(null, { status: 404 });
  }

  const params = new URLSearchParams({ language: "ko-KR" });
  const input = request.nextUrl.searchParams;
  if (!detail) {
    const page = parsePage(input.get("page") ?? "1");
    if (!page) return new Response(null, { status: 400 });
    params.set("page", String(page));
  }
  if (search) {
    const query = input.get("query");
    if (!query?.trim()) return new Response(null, { status: 400 });
    params.set("query", query);
    params.set("include_adult", "false");
  }

  const token = process.env.TMDB_ACCESS_TOKEN;
  const baseUrl = process.env.NEXT_PUBLIC_TMDB_API_BASE_URL?.replace(/\/$/, "");
  if (!token || !baseUrl) return new Response(null, { status: 500 });

  try {
    const response = await fetch(`${baseUrl}/${category}/${resource}?${params}`, {
      headers: { Authorization: `Bearer ${token}` },
      redirect: "error",
    });
    if (!response.ok) return new Response(null, { status: response.status });
    return Response.json(await response.json());
  } catch {
    return new Response(null, { status: 502 });
  }
}
