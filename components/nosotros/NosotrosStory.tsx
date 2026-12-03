import Image from 'next/image';
import Link from 'next/link';
import Reveal from './Reveal';

/**
 * Página "Nosotros": historia visual de Viento Sur en tres bloques narrativos
 * (diseño y fabricación propia · quién está detrás · tecnología y oficio).
 * La fotografía es la protagonista; el texto es el provisto por la marca.
 */
export default function NosotrosStory() {
  return (
    <>
      {/* ───────────── Bloque 1 — Diseño y fabricación propia ───────────── */}
      <section aria-labelledby="nosotros-diseno" className="container-page pt-14 sm:pt-20 lg:pt-24">
        <Reveal className="max-w-3xl">
          <p className="label">Nosotros</p>
          <h1
            id="nosotros-diseno"
            className="mt-4 font-display text-[2.5rem] font-light leading-[1.07] text-ink sm:text-5xl lg:text-6xl"
          >
            Diseño y fabricación propia
          </h1>
          <p className="mt-5 max-w-xl font-display text-xl font-light italic leading-snug text-ink/55 sm:text-2xl">
            Cada lámpara nace de una idea propia.
          </p>
        </Reveal>
      </section>

      <Reveal className="container-page mt-10 sm:mt-14">
        <figure className="relative aspect-[16/10] overflow-hidden sm:aspect-[16/9] lg:aspect-[2/1]">
          <Image
            src="/nosotros/impresion-3d.webp"
            alt="Impresora 3D dando forma, capa por capa, a la pantalla ondulada de una lámpara Viento Sur."
            fill
            priority
            sizes="(min-width: 1280px) 1216px, 100vw"
            className="object-cover object-center"
          />
        </figure>
      </Reveal>

      <section className="container-page py-16 sm:py-24">
        <div className="grid items-center gap-x-16 gap-y-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-6 lg:col-start-1">
            <p className="max-w-xl text-base leading-relaxed text-ink/70 sm:text-lg">
              Pensamos cada diseño para transformar los espacios a través de la luz, las
              texturas y la funcionalidad. Cuando el concepto está definido, lo convertimos
              en diseño digital y luego en prototipo.
            </p>
          </Reveal>
          <Reveal className="lg:col-span-6 lg:col-start-7" delayMs={120}>
            <figure className="relative aspect-[5/4] overflow-hidden">
              <Image
                src="/nosotros/fabricacion-aro.webp"
                alt="Bernardo da forma a un aro metálico en el taller, parte de la estructura de una lámpara."
                fill
                sizes="(min-width: 1024px) 48vw, (min-width: 640px) 90vw, 100vw"
                className="object-cover object-center"
              />
            </figure>
          </Reveal>
        </div>

        <div className="mt-10 grid items-center gap-x-16 gap-y-8 sm:mt-14 lg:grid-cols-12">
          <Reveal className="order-2 lg:order-1 lg:col-span-7 lg:col-start-1">
            <figure className="relative aspect-[4/3] overflow-hidden">
              <Image
                src="/nosotros/ensamble-lampara.webp"
                alt="Ensamble final de una lámpara en el taller: la pantalla montada sobre su estructura, entre las herramientas de trabajo."
                fill
                sizes="(min-width: 1024px) 56vw, (min-width: 640px) 90vw, 100vw"
                className="object-cover object-center"
              />
            </figure>
          </Reveal>
          <Reveal className="order-1 lg:order-2 lg:col-span-5 lg:col-start-8" delayMs={120}>
            <p className="max-w-md text-base leading-relaxed text-ink/70 sm:text-lg">
              Finalmente, después de muchos intentos de prueba y error, lo materializamos en
              nuestro taller para que llegue a tus manos y{' '}
              <span className="text-ink">brinde la calidez necesaria a tus espacios</span>.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ───────────── Bloque 2 — Quién está detrás ───────────── */}
      <section aria-labelledby="nosotros-quien" className="border-t border-ink/10">
        <div className="container-page py-16 sm:py-24">
          <div className="grid gap-x-14 gap-y-10 lg:grid-cols-12 lg:items-start">
            <Reveal className="lg:col-span-5 lg:row-span-2">
              <figure className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src="/nosotros/bernardo-diseno.webp"
                  alt="Bernardo, creador de Viento Sur, diseña una lámpara frente a la computadora junto a un velador encendido."
                  fill
                  sizes="(min-width: 1024px) 40vw, (min-width: 640px) 85vw, 100vw"
                  className="object-cover object-[center_20%]"
                />
              </figure>
            </Reveal>

            <Reveal className="lg:col-span-6 lg:col-start-7 lg:self-end">
              <p className="label">Quién está detrás</p>
              <h2
                id="nosotros-quien"
                className="mt-4 font-display text-3xl font-light leading-tight text-ink sm:text-[2.5rem]"
              >
                Soy Bernardo. Ingeniero industrial y creador de Viento Sur.
              </h2>
            </Reveal>

            <Reveal className="lg:col-span-6 lg:col-start-7" delayMs={100}>
              <p className="max-w-xl text-base leading-relaxed text-ink/70 sm:text-lg">
                Desde hace muchos años disfruto del proceso de probar herramientas en el
                taller de mi casa y crear muebles propios. Hace más de seis años, decidí
                profesionalizar esta pasión por el diseño y la tecnología para experimentar
                en la impresión 3D y la metalurgia aplicadas al diseño de objetos.
              </p>
            </Reveal>
          </div>

          {/* Segunda imagen, desplazada para romper la simetría. */}
          <Reveal className="mt-10 sm:mt-14 lg:mt-16">
            <figure className="relative aspect-[4/5] w-full overflow-hidden lg:ml-auto lg:aspect-[3/4] lg:max-w-md">
              <Image
                src="/nosotros/amoladora-ventana.webp"
                alt="Silueta de Bernardo trabajando una varilla metálica a contraluz de la ventana del taller."
                fill
                sizes="(min-width: 1024px) 28rem, 100vw"
                className="object-cover object-[center_30%]"
              />
            </figure>
          </Reveal>
        </div>
      </section>

      {/* ───────────── Bloque 3 — Tecnología y oficio ───────────── */}
      <section aria-labelledby="nosotros-taller" className="bg-ink-deep text-cream">
        <div className="container-page py-20 sm:py-28">
          <Reveal className="max-w-2xl">
            <p className="label text-cream/50">El taller</p>
            <h2
              id="nosotros-taller"
              className="mt-4 font-display text-3xl font-light leading-tight text-cream sm:text-4xl lg:text-5xl"
            >
              Tecnología y oficio
            </h2>
            <p className="mt-6 text-base leading-relaxed text-cream/75 sm:text-lg">
              Hoy, gran parte del proceso de Viento Sur sucede en el taller: el diseño, la
              impresión, el corte, la soldadura, las pruebas y el ensamble final.
            </p>
          </Reveal>

          <Reveal className="mt-12 sm:mt-16">
            <figure className="relative aspect-[16/10] overflow-hidden sm:aspect-[2/1]">
              <Image
                src="/nosotros/corte-chispas.webp"
                alt="Corte de una pieza metálica con amoladora; una lluvia de chispas ilumina el taller a contraluz de la ventana."
                fill
                sizes="(min-width: 1280px) 1216px, 100vw"
                className="object-cover object-center"
              />
            </figure>
          </Reveal>

          <div className="mt-4 grid gap-4 sm:mt-6 sm:grid-cols-2 sm:gap-6">
            <Reveal>
              <figure className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src="/nosotros/soldadura-chispas.webp"
                  alt="Soldadura de una estructura metálica con máscara de protección; las chispas iluminan la pared de ladrillos del taller."
                  fill
                  sizes="(min-width: 640px) 48vw, 100vw"
                  className="object-cover object-center"
                />
              </figure>
            </Reveal>
            <Reveal delayMs={120}>
              <figure className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src="/nosotros/soldadura-taller.webp"
                  alt="Bernardo suelda una pieza a ras del piso del taller, junto a la agujereadora de banco."
                  fill
                  sizes="(min-width: 640px) 48vw, 100vw"
                  className="object-cover object-[center_42%]"
                />
              </figure>
            </Reveal>
          </div>

          <Reveal className="mt-12 sm:mt-16">
            <p className="max-w-2xl text-base leading-relaxed text-cream/75 sm:text-lg">
              La tecnología se convirtió en la aliada principal para la creación de estas
              piezas. Pero también, detrás de cada producto, hay un proceso artesanal para
              idearlo y ajustar cada detalle para ofrecerles lámparas únicas y duraderas.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ───────────── Cierre ───────────── */}
      <section className="container-page py-16 sm:py-24">
        <Reveal className="flex flex-col items-start gap-8 sm:flex-row sm:items-end sm:justify-between">
          <p className="font-display text-2xl font-light leading-snug text-ink sm:text-3xl">
            <span className="block">Diseñadas en Córdoba.</span>
            <span className="block">Impresas en 3D.</span>
            <span className="block">Fabricadas localmente.</span>
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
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
