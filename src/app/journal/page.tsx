import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { formatDate } from "@/lib/format";
import { getJournal } from "@/lib/queries";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Journal",
  description:
    "Le journal de la Maison Pathé'O : ateliers, matières, archives et histoire.",
};

export default async function JournalPage() {
  const articles = await getJournal();
  const [premier, ...autres] = articles;

  return (
    <>
      <section className="container-page pb-12 pt-32 md:pb-16 md:pt-40">
        <p className="label text-or">Le Journal</p>
        <h1 className="titre-fluide mt-4 max-w-4xl text-indigo">
          Ce qui se passe dans la Maison.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-encre/65">
          Des pièces, des gestes, des archives. Quelques notes pour raconter la
          Maison autrement que par un catalogue.
        </p>
      </section>

      {premier && (
        <section className="container-page pb-16 md:pb-24">
          <Reveal>
            <Link
              href={`/journal/${premier.slug}`}
              className="group grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:gap-16"
            >
              <div className="relative aspect-[3/2] overflow-hidden bg-sable">
                <Image
                  src={premier.image ?? "/images/slides/slide-01.webp"}
                  alt={premier.titre}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                />
              </div>
              <div>
                <p className="label text-or">
                  {premier.categorie} - {formatDate(premier.date)}
                </p>
                <h2 className="mt-4 font-serif text-4xl leading-[1.04] text-indigo md:text-5xl">
                  {premier.titre}
                </h2>
                <p className="mt-5 text-lg leading-relaxed text-encre/65">
                  {premier.extrait}
                </p>
                <span className="lien-souligne label mt-8 inline-block text-indigo">
                  Lire l&apos;article
                </span>
              </div>
            </Link>
          </Reveal>
        </section>
      )}

      <section className="container-page pb-24 md:pb-32">
        <div className="grid gap-8 border-t border-indigo/15 pt-10 md:grid-cols-2">
          {autres.map((article, index) => (
            <Reveal key={article.id} delay={index * 80}>
              <Link href={`/journal/${article.slug}`} className="group block">
                <div className="relative aspect-[3/2] overflow-hidden bg-sable">
                  <Image
                    src={article.image ?? "/images/slides/slide-01.webp"}
                    alt={article.titre}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <p className="label mt-5 text-or">
                  {article.categorie} - {formatDate(article.date)}
                </p>
                <h2 className="mt-3 font-serif text-2xl leading-tight text-indigo md:text-3xl">
                  {article.titre}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-encre/60">
                  {article.extrait}
                </p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
