import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Next.js 16 새 프로젝트 기본값. 요청 시점 값(params, searchParams)은 <Suspense> 안에서 읽는다.
  cacheComponents: true,
  // Cache Components와 함께 켜는 것이 새 프로젝트 기본값. <Link>는 라우트의 정적 셸만 미리 가져온다.
  partialPrefetching: true,
  images: {
    // TMDB 포스터·배경 이미지 (utils/movies/tmdb-image.ts)
    remotePatterns: [
      {
        protocol: "https",
        hostname: "image.tmdb.org",
        pathname: "/t/p/**",
      },
    ],
  },
};

export default nextConfig;
