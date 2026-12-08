import Image from 'next/image';
import Link from 'next/link';
import Reveal from './Reveal';

/**
 * Página "Nosotros": sigue la estructura, fotos y textos del documento de la
 * marca ("Nosotros - vientosur.pdf"), en tres bloques:
 *   1. Diseño y fabricación propia — tira de 4 fotos del proceso.
 *   2. Quién está detrás — presentación de Bernardo y tríptico del taller.
 *   3. Quién está detrás (continuación) — su historia y tira de 4 fotos.
 */

type Photo = { src: string; alt: string; position?: string };

const procesoFotos: Photo[] = [
  {
    src: '/nosotros/diseno-digital.webp',
    alt: 'Diseño digital de la pantalla de una lámpara en la computadora, en penumbra.',
  },
  {
    src: '/nosotros/soldadura-chispas.webp',
    alt: 'Soldadura de una estructura metálica con máscara de protección frente a la pared de ladrillos del taller.',
  },
  {
    src: '/nosotros/nivel-pantalla.webp',
    alt: 'Prueba de una pantalla impresa en 3D sobre su base, nivelada con un nivel de burbuja.',
  },
  {
    src: '/nosotros/lampara-encendida.webp',
    alt: 'Lámpara Viento Sur terminada y encendida, con su luz cálida en un ambiente oscuro.',
    position: 'object-[center_30%]',
  },
];

const tallerFotos: Photo[] = [
  {
    src: '/nosotros/amoladora-ventana.webp',
    alt: 'Silueta de Bernardo trabajando una varilla metálica a contraluz de la ventana del taller.',
    position: 'object-[center_40%]',
  },
  {
    src: '/nosotros/corte-chispas.webp',
    alt: 'Corte de una pieza metálica; una lluvia de chispas ilumina el taller a contraluz de la ventana.',
  },
  {
    src: '/nosotros/soldadura-taller.webp',
    alt: 'Bernardo trabaja una pieza sobre el banco del taller, junto a la agujereadora de banco.',
    position: 'object-top',
  },
];

const historiaFotos: Photo[] = [
  {
    src: '/nosotros/bernardo-diseno.webp',
    alt: 'Bernardo, creador de Viento Sur, diseña una lámpara frente a la computadora junto a un velador encendido.',
    position: 'object-[center_35%]',
  },
  {
    src: '/nosotros/impresion-3d.webp',
    alt: 'Impresora 3D dando forma, capa por capa, a la pantalla plisada de una lámpara.',
  },
  {
    src: '/nosotros/fabricacion-aro.webp',
    alt: 'Bernardo da forma a un aro metálico en el taller, parte de la estructura de una lámpara.',
  },
  {
    src: '/nosotros/ensamble-lampara.webp',
    alt: 'Ensamble de una lámpara en el taller: la pantalla sobre su estructura, entre las herramientas de trabajo.',
    position: 'object-[center_45%]',
  },
];

/** Tira de fotos sin separación, como un collage: 2×2 en mobile, 4 en fila desde sm. */
function PhotoStrip({ photos, priority = false }: { photos: Photo[]; priority?: boolean }) {
  return (
    <div className="grid grid-cols-2 gap-1 sm:grid-cols-4">
      {photos.map((p, i) => (
        <Reveal key={p.src} delayMs={i * 80}>
          <figure className="relative aspect-[3/4] overflow-hidden bg-ink/5">
            <Image
              src={p.src}
              alt={p.alt}
              fill
              priority={priority && i < 2}
              sizes="(min-width: 1280px) 304px, (min-width: 640px) 25vw, 50vw"
              className={`object-cover ${p.position ?? 'object-center'}`}
            />
          </figure>
        </Reveal>
      ))}
    </div>
  );
}

export default function NosotrosStory() {
  return (
    <>
      {/* ───────────── Bloque 1 — Diseño y fabricación propia ───────────── */}
      <section aria-labelledby="nosotros-diseno" className="container-page pt-14 sm:pt-20 lg:pt-24">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="label">Nosotros</p>
          <h1
            id="nosotros-diseno"
            className="mt-4 font-display text-[2.5rem] font-light leading-[1.07] text-ink sm:text-5xl lg:text-6xl"
          >
            Diseño y fabricación propia.
          </h1>
          <p className="mt-5 font-display text-xl font-light italic leading-snug text-ink/60 sm:text-2xl">
            Cada lámpara nace de una idea propia.
          </p>
        </Reveal>

        <div className="mt-10 sm:mt-14">
          <PhotoStrip photos={procesoFotos} priority />
        </div>

        <Reveal className="mx-auto max-w-3xl py-12 text-center sm:py-16">
          <p className="text-base leading-relaxed text-ink/75 sm:text-lg">
            Pensamos cada diseño para transformar los espacios a través de la luz, las texturas
            y la funcionalidad. Cuando el concepto está definido, la convertimos en diseño
            digital y luego en prototipo. Finalmente, después de muchos intentos de prueba y
            error, la materializamos en nuestro taller para que llegue a tus manos y brinde la
            calidez necesaria a tus espacios.
          </p>
        </Reveal>
      </section>

      {/* ───────────── Bloque 2 — Quién está detrás ───────────── */}
      <section aria-labelledby="nosotros-quien" className="border-t border-ink/10">
        <div className="container-page py-16 sm:py-24">
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2
              id="nosotros-quien"
              className="font-display text-3xl font-light leading-tight text-ink sm:text-[2.5rem]"
            >
              Quién está detrás
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-ink/75 sm:text-xl">
              <span className="font-medium text-ink">Soy Bernardo.</span> Soy ingeniero
              industrial y creador de Viento Sur.
            </p>
          </Reveal>

          <div className="mt-10 grid grid-cols-2 gap-3 sm:mt-14 sm:grid-cols-3 sm:gap-6 lg:gap-10">
            {tallerFotos.map((p, i) => (
              <Reveal
                key={p.src}
                delayMs={i * 100}
                className={i === 1 ? 'col-span-2 row-start-1 sm:col-span-1 sm:row-start-auto' : ''}
              >
                <figure
                  className={`relative overflow-hidden bg-ink/5 ${
                    i === 1 ? 'aspect-[4/5] sm:aspect-[3/5]' : 'aspect-[3/5]'
                  }`}
                >
                  <Image
                    src={p.src}
                    alt={p.alt}
                    fill
                    sizes="(min-width: 1280px) 380px, (min-width: 640px) 33vw, 50vw"
                    className={`object-cover ${p.position ?? 'object-center'}`}
                  />
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── Bloque 3 — Quién está detrás (su historia) ───────────── */}
      <section aria-labelledby="nosotros-historia" className="border-t border-ink/10">
        <div className="container-page py-16 sm:py-24">
          <Reveal className="mx-auto max-w-3xl text-center">
            <h2 id="nosotros-historia" className="sr-only">
              La historia de Viento Sur
            </h2>
            <p className="text-base leading-relaxed text-ink/75 sm:text-lg">
              Desde hace muchos años disfruto del proceso de probar herramientas en el taller de
              mi casa y crear muebles propios. Hace más de seis años, decidí profesionalizar esta
              pasión por el diseño y la tecnología para experimentar en la impresión 3D y la
              metalurgia aplicadas al diseño de objetos.
            </p>
          </Reveal>

          <div className="mt-10 sm:mt-14">
            <PhotoStrip photos={historiaFotos} />
          </div>

          <Reveal className="mx-auto mt-10 max-w-3xl space-y-4 text-center sm:mt-14">
            <p className="text-base leading-relaxed text-ink/75 sm:text-lg">
              Hoy, gran parte del proceso de Viento Sur sucede en el taller: el diseño, la
              impresión, el corte, la soldadura, las pruebas y el ensamble final.
            </p>
            <p className="text-base leading-relaxed text-ink/75 sm:text-lg">
              La tecnología se convirtió en la aliada principal para la creación de estas piezas.
              Pero también, detrás de cada producto, hay un proceso artesanal para idearlo y
              ajustar cada detalle para ofrecerles{' '}
              <span className="text-ink">lámparas únicas y duraderas</span>.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ───────────── Cierre ───────────── */}
      <section className="container-page py-16 sm:py-24">
        <Reveal className="flex flex-col items-center gap-8 text-center">
          <p className="font-display text-2xl font-light leading-snug text-ink sm:text-3xl">
            <span className="block">Diseñadas en Córdoba.</span>
            <span className="block">Impresas en 3D.</span>
            <span className="block">Fabricadas localmente.</span>
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
            <Link href="/catalogo" data-cta="nosotros_ver_coleccion" className="btn-primary btn-lg">
              Ver la colección
            </Link>
            <Link href="/personalizados" data-cta="nosotros_personalizados" className="link-quiet">
              Lámparas personalizadas
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
