import { Img, type ImgProps } from '@/components/img';

/** Ersatz für next/image: liefert responsive, vorab optimierte Bilder */
export default function Image(props: ImgProps) {
  return <Img {...props} />;
}
export type { ImgProps as ImageProps };
