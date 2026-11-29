import { Header } from './header';

const mockApiEnabled = process.env.NODE_ENV === 'development' && process.env.NEXT_PUBLIC_USE_MOCK_API === 'true';

/** 각 라우트에 공통 헤더와 푸터를 제공한다. */
export function AppLayout({ children }: { children: React.ReactNode }) {
  return (
      <div className="flex min-h-screen flex-col">
        <Header />
        {mockApiEnabled && <p role="status" className="bg-amber-50 px-6 py-2 text-center text-sm text-amber-900">개발용 모의 API · 테스트 로그인: demo@umcine.test / Umcine!1234 · 데이터는 이 브라우저에만 저장돼요.</p>}
        {children}
        <footer className="mt-auto border-t border-gray-200 bg-white">
          <div className="mx-auto flex min-h-14 max-w-[1344px] items-center justify-end gap-2 px-8 py-3 text-[11px] text-gray-500">
            <img src="/images/logos/tmdb-logo.svg" alt="TMDB" className="w-6" />
            <p>This product uses the TMDB API but is not endorsed or certified by TMDB.</p>
          </div>
        </footer>
      </div>
  );
}
