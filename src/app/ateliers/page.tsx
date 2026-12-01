import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { getAteliers } from "@/lib/queries";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Ateliers et boutiques",
  description:
    "Les ateliers de la Maison Pathé'O : Abidjan, Ouagadougou, Dakar, Douala, Lomé, Bamako, Libreville, Kinshasa, Brazzaville, Luanda, Pointe-à-Pitre.",
};

export default async function AteliersPage() {
  const ateliers = await getAteliers();

  return (
    <>
      <section className="container-page pb-12 pt-32 md:pb-16 md:pt-40">
        <p className="label text-or">Ateliers et boutiques</p>
        <h1 className="titre-fluide mt-4 max-w-4xl text-indigo">
          Onze pays, une même exigence.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-encre/65">
          La Maison est présente dans onze pays. Chaque atelier garde la même
          manière de faire : prendre la mesure, choisir le tissu, ajuster
          jusqu&apos;au juste.
        </p>
      </section>

      <section className="container-page pb-24 md:pb-32">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {ateliers.map((atelier, index) => (
            <Reveal key={atelier.id} delay={(index % 3) * 60}>
              <Link
                href={`/ateliers/${atelier.slug}`}
                className="group block border border-indigo/12 bg-ivoire transition-colors hover:border-or/60"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-sable">
                  <Image
                    src={atelier.image ?? "/images/slides/slide-01.webp"}
                    alt={`Atelier Pathé'O ${atelier.ville}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  {index === 0 && (
                    <span className="label absolute left-3 top-3 bg-or px-2.5 py-1.5 text-[0.55rem] text-encre">
                      Siège
                    </span>
                  )}
                </div>
                <div className="p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h2 className="font-serif text-2xl text-indigo">
                        {atelier.ville}
                      </h2>
                      <p className="mt-1 text-xs uppercase tracking-[0.14em] text-encre/45">
                        {atelier.pays}
                      </p>
                    </div>
                    <span className="text-or transition-transform duration-300 group-hover:translate-x-1">
                      &rarr;
                    </span>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-encre/55">
                    {atelier.adresse}
                  </p>
                  <p className="mt-2 text-sm text-encre/55">
                    {atelier.horaires}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-indigo/15 pt-8 md:flex-row md:items-center">
            <p className="max-w-xl text-sm leading-relaxed text-encre/60">
              Vous ne trouvez pas votre ville ? L&apos;atelier d&apos;Abidjan
              peut prendre les mesures à distance et expédier la pièce.
            </p>
            <Link href="/sur-mesure#rendez-vous" className="btn btn-primary">
              Prendre rendez-vous
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
