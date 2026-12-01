import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Accordion } from "@/components/accordion";
import { AddToCart } from "@/components/add-to-cart";
import { ModeleCard } from "@/components/modele-card";
import { Reveal } from "@/components/reveal";
import { formatPrix } from "@/lib/format";
import { getModele, getModelesSimilaires } from "@/lib/queries";

export const dynamic = "force-dynamic";

const nomsCategories: Record<string, string> = {
  femme: "Femme",
  homme: "Homme",
  unisexe: "Pièces mixtes",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const modele = await getModele(slug);
  if (!modele) return { title: "Pièce introuvable" };
  return {
    title: modele.nom,
    description: modele.description,
    openGraph: {
      images: [{ url: modele.image }],
    },
  };
}

export default async function ModelePage({
  params,
}: {
  params: Promise<{ categorie: string; slug: string }>;
}) {
  const { categorie, slug } = await params;
  const modele = await getModele(slug);

  if (!modele) notFound();

  const similaires = await getModelesSimilaires(modele.categorie, modele.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: modele.nom,
    description: modele.description,
    image: modele.image,
    brand: { "@type": "Brand", name: "Maison Pathé'O" },
    material: modele.matiere,
    offers: modele.prix
      ? {
          "@type": "Offer",
          price: modele.prix,
          priceCurrency: "XOF",
          availability: "https://schema.org/InStock",
        }
      : undefined,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="container-page pt-28 md:pt-36">
        <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.14em] text-encre/45">
          <Link href="/collections" className="hover:text-or">
            Collections
          </Link>
          <span>/</span>
          <Link
            href={`/collections/${modele.categorie}`}
            className="hover:text-or"
          >
            {nomsCategories[modele.categorie] ?? modele.categorie}
          </Link>
          <span>/</span>
          <span className="text-encre/70">{modele.nom}</span>
        </div>
      </section>

      <section className="container-page mt-6 pb-20 md:mt-10 md:pb-28">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
          <div>
            <div className="relative aspect-[4/5] overflow-hidden bg-sable">
              <Image
                src={modele.image}
                alt={modele.nom}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover"
              />
            </div>
            {modele.medias.length > 1 && (
              <div className="mt-3 grid grid-cols-3 gap-3">
                {modele.medias.slice(0, 3).map((media, index) => (
                  <div
                    key={media.id}
                    className="relative aspect-square overflow-hidden bg-sable"
                  >
                    <Image
                      src={media.url}
                      alt={`${modele.nom}, détail ${index + 1}`}
                      fill
                      sizes="(max-width: 1024px) 33vw, 18vw"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="lg:sticky lg:top-32 lg:self-start">
            <p className="label text-or">
              {modele.type} - {modele.matiere}
            </p>
            <h1 className="mt-4 font-serif text-4xl leading-[1.02] text-indigo md:text-5xl">
              {modele.nom}
            </h1>
            <p className="mt-4 text-xl text-encre/75">
              {formatPrix(modele.prix)}
            </p>

            <p className="mt-6 max-w-lg leading-relaxed text-encre/65">
              {modele.description}
            </p>

            <div className="mt-8">
              <AddToCart
                slug={modele.slug}
                nom={modele.nom}
                prix={modele.prix}
                image={modele.image}
              />
            </div>

            <div className="mt-10">
              <Accordion titre="Matière et entretien" ouvert>
                <p>
                  {modele.matiere}. Nettoyage doux, à l&apos;eau froide ou
                  nettoyage à sec selon la pièce. Repasser à fer doux, sur
                  l&apos;envers.
                </p>
              </Accordion>
              <Accordion titre="Livraison et retours">
                <p>
                  Livraison offerte à Abidjan. Expédition vers les autres pays
                  de la Maison sous 5 à 10 jours. Retours acceptés sous 14
                  jours, hors pièces sur-mesure.
                </p>
              </Accordion>
              <Accordion titre="Le Passeport Pathé'O">
                <p>
                  Cette pièce peut recevoir un Passeport : un certificat
                  numérique qui relie la pièce à son atelier, à sa matière et à
                  la main qui l&apos;a faite.
                </p>
                <Link
                  href="/passeport"
                  className="lien-souligne mt-4 inline-block text-indigo"
                >
                  Découvrir le Passeport
                </Link>
              </Accordion>
            </div>

            <div className="mt-10 border-t border-indigo/15 pt-6">
              <p className="font-serif text-xl italic leading-relaxed text-indigo/80">
                « Chaque pièce porte le fil de la Maison, de l&apos;atelier
                d&apos;Abidjan aux mains qui la portent. »
              </p>
            </div>
          </div>
        </div>
      </section>

      {similaires.length > 0 && (
        <section className="container-page pb-24 md:pb-32">
          <div className="border-t border-indigo/15 pt-8">
            <p className="label text-or">Dans le même fil</p>
            <h2 className="mt-3 font-serif text-3xl text-indigo md:text-4xl">
              Continuer la collection
            </h2>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-6">
            {similaires.map((item, index) => (
              <Reveal key={item.id} delay={index * 50}>
                <ModeleCard modele={item} />
              </Reveal>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
