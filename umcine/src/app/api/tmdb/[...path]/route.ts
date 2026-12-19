import type { NextRequest } from "next/server";

export async function GET(request: NextRequest, context: RouteContext<"/api/tmdb/[...path]">) {
  const path = (await context.params).path.join("/");
  if (!/^(movie\/(popular|\d+)|search\/movie)$/.test(path)) {
    return new Response(null, { status: 404 });
  }

  const base = process.env.VITE_TMDB_API_BASE_URL;
  const token = process.env.VITE_TMDB_ACCESS_TOKEN;
  if (!base || !token) return new Response(null, { status: 503 });

  const url = new URL(base.replace(/\/$/, "") + "/" + path);
  url.searchParams.set("language", "ko-KR");
  const params = request.nextUrl.searchParams;
  if (path === "search/movie") {
    url.searchParams.set("query", params.get("query") ?? "");
    url.searchParams.set("include_adult", "false");
  }
  if (params.has("page")) url.searchParams.set("page", params.get("page")!);

  try {
    const response = await fetch(url, {
      headers: { Authorization: "Bearer " + token },
      redirect: "error",
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) return new Response(null, { status: response.status });
    return Response.json(await response.json());
  } catch {
    return new Response(null, { status: 502 });
  }
}
