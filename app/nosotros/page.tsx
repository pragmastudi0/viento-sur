import type { Metadata } from 'next';
import NosotrosStory from '@/components/nosotros/NosotrosStory';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Nosotros: lámparas diseñadas en Córdoba',
  description:
    'Viento Sur diseña y fabrica lámparas en Córdoba Capital. Conocé nuestras piezas impresas en 3D y el cuidado por sus formas, materiales y texturas.',
  path: '/nosotros',
});

export default function NosotrosPage() {
  return <NosotrosStory />;
}
