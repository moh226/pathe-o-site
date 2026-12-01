import Link from "next/link";
import { ModeleCard } from "@/components/modele-card";
import { getModeles, rechercher } from "@/lib/queries";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Recherche",
  description: "Rechercher une pièce, une matière ou une collection.",
};

export default async function RecherchePage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const requete = (q ?? "").trim();
  const resultats = requete ? await rechercher(requete) : [];
  const suggestions = requete ? [] : (await getModeles()).slice(0, 8);

  return (
    <section className="container-page pb-24 pt-32 md:pb-32 md:pt-40">
      <p className="label text-or">Recherche</p>
      <h1 className="titre-section mt-4 text-indigo">
        Trouver une pièce dans le fil.
      </h1>

      <form action="/recherche" method="get" className="mt-8 max-w-2xl">
        <label htmlFor="q" className="sr-only">
          Rechercher
        </label>
        <div className="flex gap-3 border-b border-indigo/30 pb-2">
          <input
            id="q"
            name="q"
            defaultValue={requete}
            placeholder="Robe, pagne tissé, chemise, boubou..."
            className="min-w-0 flex-1 bg-transparent py-2 text-lg outline-none placeholder:text-encre/35"
          />
          <button
            type="submit"
            className="label text-indigo transition-colors hover:text-or"
          >
            Chercher
          </button>
        </div>
      </form>

      {requete && (
        <div className="mt-10">
          <p className="text-sm text-encre/50">
            {resultats.length} résultat{resultats.length > 1 ? "s" : ""} pour
            « {requete} »
          </p>

          {resultats.length > 0 ? (
            <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-6">
              {resultats.map((modele) => (
                <ModeleCard key={modele.id} modele={modele} />
              ))}
            </div>
          ) : (
            <div className="mt-8 max-w-xl">
              <p className="leading-relaxed text-encre/65">
                Aucune pièce ne correspond. Essayez un type de pièce, une
                matière, ou parcourez les collections.
              </p>
              <Link href="/collections" className="btn btn-primary mt-6">
                Voir les collections
              </Link>
            </div>
          )}
        </div>
      )}

      {!requete && (
        <div className="mt-14">
          <p className="label text-or">Quelques pièces</p>
          <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-6">
            {suggestions.map((modele) => (
              <ModeleCard key={modele.id} modele={modele} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
