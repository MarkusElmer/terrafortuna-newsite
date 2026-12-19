import type { AnchorHTMLAttributes, ReactNode } from 'react';

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; children?: ReactNode; prefetch?: boolean };

/** Ersatz für next/link: ein normaler Link. Das /it/-Präfix setzt der Seiten-Renderer zentral. */
export default function Link({ href, children, prefetch: _prefetch, ...rest }: Props) {
  return (
    <a href={href} {...rest}>
      {children}
    </a>
  );
}
