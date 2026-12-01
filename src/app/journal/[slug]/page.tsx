import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDate } from "@/lib/format";
import { getArticle, getJournal } from "@/lib/queries";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) return { title: "Article introuvable" };
  return {
    title: article.titre,
    description: article.extrait,
    openGraph: { images: article.image ? [{ url: article.image }] : [] },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) notFound();

  const autres = (await getJournal())
    .filter((item) => item.slug !== slug)
    .slice(0, 2);

  const paragraphes = article.contenu.split("\n\n");

  return (
    <>
      <article className="container-page pt-28 md:pt-36">
        <div className="mx-auto max-w-3xl">
          <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.14em] text-encre/45">
            <Link href="/journal" className="hover:text-or">
              Journal
            </Link>
            <span>/</span>
            <span>{article.categorie}</span>
          </div>
          <p className="label mt-8 text-or">
            {article.categorie} - {formatDate(article.date)}
          </p>
          <h1 className="mt-4 font-serif text-4xl leading-[1.04] text-indigo md:text-6xl">
            {article.titre}
          </h1>
          <p className="mt-6 text-xl leading-relaxed text-encre/65">
            {article.extrait}
          </p>
        </div>

        <div className="relative mx-auto mt-10 aspect-[3/2] max-w-5xl overflow-hidden bg-sable md:mt-14">
          <Image
            src={article.image ?? "/images/slides/slide-01.webp"}
            alt={article.titre}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 70vw"
            className="object-cover"
          />
        </div>

        <div className="mx-auto mt-12 max-w-2xl md:mt-16">
          {paragraphes.map((paragraphe, index) => (
            <p
              key={index}
              className="mb-6 text-lg leading-[1.8] text-encre/75 first:text-xl first:leading-[1.7]"
            >
              {paragraphe}
            </p>
          ))}

          <div className="mt-12 border-t border-indigo/15 pt-6">
            <p className="text-sm text-encre/45">
              Texte de démonstration pour le prototype. Les contenus définitifs
              seront relus et validés avec la Maison.
            </p>
          </div>
        </div>
      </article>

      <section className="container-page py-20 md:py-28">
        <div className="border-t border-indigo/15 pt-8">
          <p className="label text-or">Continuer à lire</p>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {autres.map((item) => (
              <Link
                key={item.id}
                href={`/journal/${item.slug}`}
                className="group flex items-baseline justify-between gap-6 border-b border-indigo/15 py-5"
              >
                <div>
                  <p className="label text-encre/40">{item.categorie}</p>
                  <p className="mt-2 font-serif text-2xl leading-tight text-indigo group-hover:text-or">
                    {item.titre}
                  </p>
                </div>
                <span className="text-or transition-transform duration-300 group-hover:translate-x-1">
                  &rarr;
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
