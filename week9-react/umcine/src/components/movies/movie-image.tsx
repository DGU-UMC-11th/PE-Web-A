'use client';

import Image from 'next/image';
import { useState } from 'react';
import { cn } from '../../utils/cn';
/** 이미지 경로가 없거나 로드에 실패하면 대체 안내를 표시한다. */
export function MovieImage({ src, alt, className, sizes = "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw" }: { src: string | null; alt: string; className: string; sizes?: string }) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  return src && failedSrc !== src
    ? <Image src={src} alt={alt} width={780} height={1170} sizes={sizes} onError={() => setFailedSrc(src)} className={className} />
    : <div role="img" aria-label={`${alt || '배경'}: 이미지 없음`} className={cn(className, 'flex items-center justify-center bg-gray-200 text-sm text-gray-600')}>이미지 없음</div>;
}
