import Image from "next/image";
interface MovieImageProps { src: string | null; alt: string; className: string }
export function MovieImage({ src, alt, className }: MovieImageProps) {
  return src ? <Image key={src} src={src} alt={alt} width={780} height={1170} sizes="(max-width: 640px) 50vw, 25vw" className={className} /> : (
    <div role="img" aria-label={alt} className={`${className} flex items-center justify-center bg-gray-200 text-sm text-gray-500`}>이미지 없음</div>
  );
}
