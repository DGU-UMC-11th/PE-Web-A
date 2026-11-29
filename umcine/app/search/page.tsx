import { Suspense } from "react";
import { SearchPage } from "../../src/views/movies/search-page";

// useSearchParams를 쓰는 화면은 Suspense로 감싸야 빌드가 돼요.
export default function Search() {
  return (
    <Suspense fallback={<p className="p-8">검색 화면을 불러오는 중이에요.</p>}>
      <SearchPage />
    </Suspense>
  );
}