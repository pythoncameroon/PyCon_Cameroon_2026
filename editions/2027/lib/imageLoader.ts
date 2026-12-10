const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export function withBasePath(src: string) {
  if (!src.startsWith('/') || src.startsWith('//') || src.startsWith(`${BASE_PATH}/`)) return src;
  return `${BASE_PATH}${src}`;
}

export default function imageLoader({ src }: { src: string; width: number; quality?: number }) {
  return withBasePath(src);
}
