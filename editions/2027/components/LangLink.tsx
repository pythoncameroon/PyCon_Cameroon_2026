'use client';

import NextLink from 'next/link';
import type { ComponentProps } from 'react';
import { useLang } from '../lib/i18n';
import { localePath } from '../lib/locale';

export default function Link({ href, ...rest }: ComponentProps<typeof NextLink>) {
  const { lang } = useLang();
  return <NextLink href={typeof href === 'string' ? localePath(lang, href) : href} {...rest} />;
}
