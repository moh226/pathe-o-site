import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/reveal";
import { getAtelier, getAteliers } from "@/lib/queries";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const atelier = await getAtelier(slug);
  if (!atelier) return { title: "Atelier introuvable" };
  return {
    title: `Atelier ${atelier.ville}`,
    description: `Atelier Pathé'O à ${atelier.ville}, ${atelier.pays}. ${atelier.adresse}.`,
  };
}

export default async function AtelierPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const atelier = await getAtelier(slug);
  if (!atelier) notFound();

  const autres = (await getAteliers())
    .filter((item) => item.slug !== slug)
    .slice(0, 3);

  return (
    <>
      <section className="container-page pt-28 md:pt-36">
        <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.14em] text-encre/45">
          <Link href="/ateliers" className="hover:text-or">
            Ateliers
          </Link>
          <span>/</span>
          <span className="text-encre/70">{atelier.ville}</span>
        </div>
      </section>

      <section className="container-page mt-6 pb-20 md:mt-10 md:pb-28">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div className="relative aspect-[4/3] overflow-hidden bg-sable">
            <Image
              src={atelier.image ?? "/images/slides/slide-01.webp"}
              alt={`Atelier Pathé'O ${atelier.ville}`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-cover"
            />
          </div>

          <div className="lg:pt-4">
            <p className="label text-or">
              {atelier.pays} - Atelier
            </p>
            <h1 className="mt-4 font-serif text-5xl leading-[1.02] text-indigo md:text-6xl">
              {atelier.ville}
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-encre/65">
              Un atelier de la Maison, ouvert pour les essayages, les
              rendez-vous sur-mesure et le conseil.
            </p>

            <dl className="mt-8 space-y-5 border-t border-indigo/15 pt-6">
              <div>
                <dt className="label text-encre/40">Adresse</dt>
                <dd className="mt-2 text-encre/75">{atelier.adresse}</dd>
              </div>
              <div>
                <dt className="label text-encre/40">Horaires</dt>
                <dd className="mt-2 text-encre/75">{atelier.horaires}</dd>
              </div>
              <div>
                <dt className="label text-encre/40">Contact</dt>
                <dd className="mt-2 space-y-1 text-encre/75">
                  {atelier.telephone && (
                    <a
                      href={`tel:${atelier.telephone.replace(/\s/g, "")}`}
                      className="block hover:text-or"
                    >
                      {atelier.telephone}
                    </a>
                  )}
                  {atelier.email && (
                    <a
                      href={`mailto:${atelier.email}`}
                      className="block hover:text-or"
                    >
                      {atelier.email}
                    </a>
                  )}
                </dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/sur-mesure#rendez-vous" className="btn btn-primary">
                Prendre rendez-vous
              </Link>
              <a
                href={`https://wa.me/22556767501?text=${encodeURIComponent(
                  `Bonjour, je souhaite un rendez-vous à l'atelier de ${atelier.ville}.`,
                )}`}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="container-page pb-24 md:pb-32">
        <Reveal>
          <div className="border-t border-indigo/15 pt-8">
            <p className="label text-or">Continuer le fil</p>
            <h2 className="mt-3 font-serif text-3xl text-indigo md:text-4xl">
              Les autres ateliers
            </h2>
          </div>
        </Reveal>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {autres.map((item, index) => (
            <Reveal key={item.id} delay={index * 60}>
              <Link
                href={`/ateliers/${item.slug}`}
                className="group flex items-center justify-between border-b border-indigo/15 py-5"
              >
                <div>
                  <p className="font-serif text-2xl text-indigo">
                    {item.ville}
                  </p>
                  <p className="mt-1 text-xs uppercase tracking-[0.14em] text-encre/45">
                    {item.pays}
                  </p>
                </div>
                <span className="text-or transition-transform duration-300 group-hover:translate-x-1">
                  &rarr;
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
