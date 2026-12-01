import Link from "next/link";
import { notFound } from "next/navigation";
import { ModeleCard } from "@/components/modele-card";
import { Reveal } from "@/components/reveal";
import { getModeles } from "@/lib/queries";

export const dynamic = "force-dynamic";

const categories: Record<string, { nom: string; intro: string }> = {
  femme: {
    nom: "Femme",
    intro:
      "Robes, chemises et ensembles. Des coupes qui laissent la place au geste et au tissu.",
  },
  homme: {
    nom: "Homme",
    intro:
      "Chemises, polos et ensembles. Une élégance droite, sans raideur, pensée pour le quotidien.",
  },
  unisexe: {
    nom: "Pièces mixtes",
    intro:
      "Boubous, chemises et ensembles. Des pièces qui ne demandent qu'un corps et une allure.",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ categorie: string }>;
}) {
  const { categorie } = await params;
  const univers = categories[categorie];
  return {
    title: univers ? univers.nom : "Collections",
    description: univers?.intro,
  };
}

export default async function CategoriePage({
  params,
  searchParams,
}: {
  params: Promise<{ categorie: string }>;
  searchParams: Promise<{ type?: string }>;
}) {
  const { categorie } = await params;
  const { type } = await searchParams;
  const univers = categories[categorie];

  if (!univers) notFound();

  const tous = await getModeles(categorie);
  const types = Array.from(new Set(tous.map((modele) => modele.type))).sort();
  const modeles = type
    ? tous.filter((modele) => modele.type === type)
    : tous;

  return (
    <>
      <section className="container-page pb-10 pt-32 md:pb-14 md:pt-40">
        <div className="flex items-center gap-3 text-xs uppercase tracking-[0.14em] text-encre/45">
          <Link href="/collections" className="hover:text-or">
            Collections
          </Link>
          <span>/</span>
          <span>{univers.nom}</span>
        </div>

        <h1 className="titre-fluide mt-5 max-w-4xl text-indigo">
          {univers.nom}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-encre/65">
          {univers.intro}
        </p>
      </section>

      <section className="container-page pb-24 md:pb-32">
        <div className="flex flex-wrap items-center gap-2 border-y border-indigo/15 py-4">
          <Link
            href={`/collections/${categorie}`}
            className={
              !type
                ? "bg-indigo px-4 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-ivoire"
                : "border border-indigo/20 px-4 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-indigo hover:border-indigo"
            }
          >
            Tout ({tous.length})
          </Link>
          {types.map((valeur) => {
            const nombre = tous.filter(
              (modele) => modele.type === valeur,
            ).length;
            return (
              <Link
                key={valeur}
                href={`/collections/${categorie}?type=${encodeURIComponent(valeur)}`}
                className={
                  type === valeur
                    ? "bg-indigo px-4 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-ivoire"
                    : "border border-indigo/20 px-4 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-indigo hover:border-indigo"
                }
              >
                {valeur} ({nombre})
              </Link>
            );
          })}
        </div>

        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-6">
          {modeles.map((modele, index) => (
            <Reveal key={modele.id} delay={(index % 4) * 50}>
              <ModeleCard modele={modele} priorite={index < 4} />
            </Reveal>
          ))}
        </div>

        {modeles.length === 0 && (
          <p className="mt-12 text-center text-encre/50">
            Aucune pièce dans cette catégorie pour le moment.
          </p>
        )}
      </section>
    </>
  );
}
