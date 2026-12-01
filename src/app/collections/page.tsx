import Image from "next/image";
import Link from "next/link";
import { ModeleCard } from "@/components/modele-card";
import { Reveal } from "@/components/reveal";
import { getModeles } from "@/lib/queries";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Collections",
  description:
    "Les pièces de la Maison Pathé'O : robes, ensembles, chemises, polos et boubous taillés à la main.",
};

const univers = [
  {
    slug: "femme",
    nom: "Femme",
    texte: "Robes, chemises et ensembles. Des lignes qui accompagnent le mouvement.",
    image: "/images/modeles/belle-robe-en-pagne-tisse-fait-main-120.webp",
  },
  {
    slug: "homme",
    nom: "Homme",
    texte: "Chemises, polos et ensembles. Une élégance qui tient debout.",
    image: "/images/modeles/ensemble-polo-pathe-o-145.webp",
  },
  {
    slug: "unisexe",
    nom: "Pièces mixtes",
    texte: "Boubous, chemises et ensembles qui ne demandent qu'un corps.",
    image: "/images/modeles/boubou-en-lin-tisse-130.webp",
  },
];

export default async function CollectionsPage() {
  const modeles = await getModeles();

  return (
    <>
      <section className="container-page pb-12 pt-32 md:pb-16 md:pt-40">
        <p className="label text-or">Les collections</p>
        <h1 className="titre-fluide mt-4 max-w-4xl text-indigo">
          Une écriture, pas une saison.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-encre/65">
          Chaque pièce est coupée, assemblée et finie dans l&apos;atelier. Les
          matières viennent du pays : pagne tissé, lin tissé, voile de coton,
          Mougouba.
        </p>
      </section>

      <section className="container-page pb-16 md:pb-24">
        <div className="grid gap-6 md:grid-cols-3">
          {univers.map((item, index) => {
            const nombre = modeles.filter(
              (modele) => modele.categorie === item.slug,
            ).length;
            return (
              <Reveal key={item.slug} delay={index * 80}>
                <Link
                  href={`/collections/${item.slug}`}
                  className="group relative block aspect-[3/4] overflow-hidden bg-sable"
                >
                  <Image
                    src={item.image}
                    alt={item.nom}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-indigo/90 via-indigo/15 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 text-ivoire">
                    <p className="label text-or">
                      {String(nombre).padStart(2, "0")} pièces
                    </p>
                    <h2 className="mt-2 font-serif text-3xl">{item.nom}</h2>
                    <p className="mt-2 max-w-xs text-sm leading-relaxed text-ivoire/70">
                      {item.texte}
                    </p>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="container-page pb-24 md:pb-32">
        <div className="flex items-end justify-between gap-5 border-t border-indigo/15 pt-8">
          <div>
            <p className="label text-or">Toutes les pièces</p>
            <h2 className="mt-3 font-serif text-3xl text-indigo md:text-4xl">
              {modeles.length} silhouettes
            </h2>
          </div>
          <p className="hidden max-w-xs text-right text-sm leading-relaxed text-encre/50 md:block">
            Photos d&apos;archives de la Maison. Les prix sont indicatifs dans
            ce prototype.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-6">
          {modeles.map((modele, index) => (
            <Reveal key={modele.id} delay={(index % 4) * 50}>
              <ModeleCard modele={modele} />
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
