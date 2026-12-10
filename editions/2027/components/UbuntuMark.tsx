import Image from 'next/image';

/**
 * The Ubuntu Cameroon symbol in the right colour for the theme: the official orange mark on light
 * grounds, the official white mark in the dark theme (globals.css swaps them, so there is no flash).
 * Files: public/ubuntu-cameroon/, from github.com/Ubuntu-Cameroon/logo-works.
 */
export function UbuntuMark({ size, className = '' }: { size: number; className?: string }) {
  return (
    <>
      <Image className={`ubu-mark ubu-mark--light ${className}`} src="/ubuntu-cameroon/symbol-orange.svg" alt="" width={size} height={size} />
      <Image className={`ubu-mark ubu-mark--dark ${className}`} src="/ubuntu-cameroon/symbol-white.svg" alt="" width={size} height={size} />
    </>
  );
}
