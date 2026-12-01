import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { getPresse } from "@/lib/queries";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Presse",
  description:
    "Les retombées presse de la Maison Pathé'O : 50 ans, Burkina Faso, Abidjan, distinctions et portraits.",
};

export default async function PressePage() {
  const articles = await getPresse();
  const rubriques = Array.from(
    new Set(articles.map((article) => article.rubrique ?? "Presse")),
  );

  return (
    <>
      <section className="container-page pb-12 pt-32 md:pb-16 md:pt-40">
        <p className="label text-or">Ils parlent de nous</p>
        <h1 className="titre-fluide mt-4 max-w-4xl text-indigo">
          Un demi-siècle raconté par les autres.
        </h1>
        <div className="mt-8 grid gap-8 border-t border-indigo/15 pt-6 md:grid-cols-[1fr_auto] md:items-end">
          <p className="max-w-2xl text-lg leading-relaxed text-encre/65">
            Cent quatre retombées, de Ouagadougou à Abidjan, de la BBC à la
            presse panafricaine. Cette page rassemble les liens vérifiés et
            classés. Le prototype en montre un premier échantillon.
          </p>
          <div className="flex items-baseline gap-3">
            <span className="font-serif text-5xl text-indigo">104</span>
            <span className="label text-encre/45">liens recensés</span>
          </div>
        </div>
      </section>

      <section className="container-page pb-24 md:pb-32">
        <div className="flex flex-wrap gap-2 border-y border-indigo/15 py-4">
          <span className="bg-indigo px-4 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-ivoire">
            Toutes
          </span>
          {rubriques.map((rubrique) => (
            <span
              key={rubrique}
              className="border border-indigo/20 px-4 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-indigo/60"
            >
              {rubrique}
            </span>
          ))}
        </div>

        <div className="mt-10 space-y-14">
          {rubriques.map((rubrique) => {
            const liste = articles.filter(
              (article) => (article.rubrique ?? "Presse") === rubrique,
            );
            return (
              <div key={rubrique}>
                <Reveal>
                  <div className="flex items-baseline justify-between gap-4 border-b border-indigo/20 pb-3">
                    <h2 className="font-serif text-2xl text-indigo md:text-3xl">
                      {rubrique}
                    </h2>
                    <span className="label text-encre/40">
                      {String(liste.length).padStart(2, "0")}
                    </span>
                  </div>
                </Reveal>

                <div>
                  {liste.map((article, index) => (
                    <Reveal key={article.id} delay={index * 40}>
                      <a
                        href={article.url}
                        target="_blank"
                        rel="noreferrer"
                        className="group grid gap-2 border-b border-indigo/10 py-5 md:grid-cols-[12rem_1fr_auto] md:items-baseline md:gap-8"
                      >
                        <span className="label text-or">{article.media}</span>
                        <div>
                          <p className="font-serif text-xl leading-snug text-indigo group-hover:text-or md:text-2xl">
                            {article.titre}
                          </p>
                          {article.extrait && (
                            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-encre/55">
                              {article.extrait}
                            </p>
                          )}
                        </div>
                        <span className="text-xs uppercase tracking-[0.14em] text-encre/35 transition-transform duration-300 group-hover:translate-x-1">
                          Lire &rarr;
                        </span>
                      </a>
                    </Reveal>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <Reveal>
          <div className="mt-16 flex flex-col items-start justify-between gap-6 bg-sable/40 p-8 md:flex-row md:items-center md:p-10">
            <div>
              <p className="label text-or">Kit presse</p>
              <h2 className="mt-3 font-serif text-3xl text-indigo">
                Logos, photos HD, biographies, chiffres clés.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-encre/60">
                Un dossier prêt à l&apos;emploi pour les journalistes et les
                partenaires. Disponible sur demande pendant la phase de
                prototype.
              </p>
            </div>
            <Link href="/contact" className="btn btn-primary shrink-0">
              Demander le kit
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
