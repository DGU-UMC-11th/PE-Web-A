import { NextRequest } from "next/server";
import { getTmdbEnv } from "../../../../config/env";
export async function GET(request: NextRequest, { params }: { params: Promise<{ path: string[] }> }) {
 const path = (await params).path.join("/");
 if (!/^(movie\/(popular|[1-9]\d*)|search\/movie)$/.test(path)) return Response.json({ message: "잘못된 요청이에요." }, {status: 404});
 try {
  const env = getTmdbEnv();
  const url = new URL(`${env.tmdbApiBaseUrl}/${path}`);
  for (const key of ["page", "query", "language", "include_adult"]) {
   const value = request.nextUrl.searchParams.get(key); if (value !== null) url.searchParams.set(key, value);
  }
  const response = await fetch(url, { headers: { Authorization: `Bearer ${env.tmdbAccessToken}` }, cache: "no-store" });
  return Response.json(await response.json(), {status: response.status});
 } catch { return Response.json({message: "영화 정보를 불러오지 못했어요."}, {status: 502}); }
}
