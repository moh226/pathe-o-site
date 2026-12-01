import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/hero";
import { ModeleCard } from "@/components/modele-card";
import { Reveal } from "@/components/reveal";
import { SectionTitre } from "@/components/section-titre";
import { formatDate } from "@/lib/format";
import {
  getAteliers,
  getChapitres,
  getJournal,
  getModeleVedettes,
  getPresse,
  getSlides,
} from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function Page() {
  const [slides, vedettes, chapitres, ateliers, presse, journal] =
    await Promise.all([
      getSlides(),
      getModeleVedettes(8),
      getChapitres(),
      getAteliers(),
      getPresse(),
      getJournal(),
    ]);

  const hero = slides[0]?.image ?? "/images/slides/slide-01.webp";
  const fil = [chapitres[0], chapitres[2], chapitres[5]].filter(Boolean);

  return (
    <>
      <Hero image={hero} />

      {/* Manifeste */}
      <section className="container-page py-20 md:py-32">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
          <Reveal>
            <p className="label text-or">La Maison</p>
            <h2 className="titre-section mt-4 text-indigo">
              Une maison ne se raconte pas en une page.
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="text-xl leading-relaxed text-encre/80 md:text-2xl">
              Elle se raconte en fils. Celui du tisserand, celui du tailleur,
              celui qui relie une commande de 1971 à une pièce portée
              aujourd&apos;hui.
            </p>
            <p className="mt-6 max-w-xl leading-relaxed text-encre/60">
              Depuis plus de cinquante ans, la Maison Pathé&apos;O habille des
              silhouettes à Abidjan, Ouagadougou, Dakar, Douala, Kinshasa et
              Pointe-à-Pitre. Le geste est resté le même : prendre la mesure,
              couper, ajuster, transmettre.
            </p>
            <div className="mt-9 grid grid-cols-3 gap-6 border-t border-indigo/15 pt-6">
              <div>
                <p className="font-serif text-3xl text-indigo">1971</p>
                <p className="label mt-1 text-encre/45">Ouverture</p>
              </div>
              <div>
                <p className="font-serif text-3xl text-indigo">11</p>
                <p className="label mt-1 text-encre/45">Pays</p>
              </div>
              <div>
                <p className="font-serif text-3xl text-indigo">49</p>
                <p className="label mt-1 text-encre/45">Pièces</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Pièces à la une */}
      <section className="container-page pb-20 md:pb-32">
        <Reveal>
          <SectionTitre
            label="Les pièces"
            titre="Une écriture, pas une saison."
            href="/collections"
            lien="Voir toutes les pièces"
          />
        </Reveal>

        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:mt-14 md:grid-cols-4 md:gap-x-6">
          {vedettes.map((modele, index) => (
            <Reveal key={modele.id} delay={(index % 4) * 80}>
              <ModeleCard modele={modele} priorite={index < 4} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Le Fil */}
      <section id="le-fil" className="bg-indigo py-20 text-ivoire md:py-32">
        <div className="container-page">
          <Reveal>
            <SectionTitre
              label="Le Fil"
              titre="De 1971 à aujourd'hui, une même main."
              href="/maison#le-fil"
              lien="Lire la chronologie"
              clair
            />
          </Reveal>

          <div className="mt-14 grid gap-0 lg:grid-cols-3">
            {fil.map((chapitre, index) => (
              <Reveal key={chapitre.id} delay={index * 100}>
                <article className="group relative border-t border-ivoire/20 pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                  <div className="relative aspect-[4/3] overflow-hidden bg-indigo/40">
                    <Image
                      src={chapitre.image ?? "/images/slides/slide-01.webp"}
                      alt={chapitre.titre}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover opacity-85 transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <p className="label mt-6 text-or">{chapitre.annee}</p>
                  <h3 className="mt-3 font-serif text-2xl leading-tight">
                    {chapitre.titre}
                  </h3>
                  <p className="mt-3 max-w-sm text-sm leading-relaxed text-ivoire/60">
                    {chapitre.texte}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Sur-mesure */}
      <section className="container-page py-20 md:py-32">
        <div className="grid items-stretch gap-0 overflow-hidden bg-vert text-ivoire lg:grid-cols-2">
          <div className="relative min-h-[22rem] lg:min-h-[34rem]">
            <Image
              src="/images/slides/slide-04.webp"
              alt="Dans l'atelier Pathé'O"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col justify-center p-8 md:p-14 lg:p-20">
            <p className="label text-or">L'Atelier</p>
            <h2 className="mt-4 font-serif text-4xl leading-[1.02] md:text-5xl">
              Une pièce qui n&apos;existe qu&apos;une fois.
            </h2>
            <p className="mt-6 max-w-lg text-sm leading-relaxed text-ivoire/75 md:text-base">
              Le sur-mesure est le cœur de la Maison. Choisissez une
              silhouette, un tissu, une ville. L&apos;atelier vous répond, prend
              les mesures, ajuste. De la première esquisse au dernier essayage,
              le fil ne se perd pas.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/sur-mesure" className="btn btn-clair">
                Composer ma pièce
              </Link>
              <Link
                href="/ateliers"
                className="btn border border-ivoire/40 text-ivoire hover:bg-ivoire hover:text-vert"
              >
                Trouver un atelier
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Ateliers */}
      <section className="container-page pb-20 md:pb-32">
        <Reveal>
          <SectionTitre
            label="Les ateliers"
            titre="Onze pays, une même exigence."
            href="/ateliers"
            lien="Voir tous les ateliers"
          />
        </Reveal>
        <div className="mt-10 border-t border-indigo/15">
          {ateliers.slice(0, 6).map((atelier, index) => (
            <Reveal key={atelier.id} delay={index * 40}>
              <Link
                href={`/ateliers/${atelier.slug}`}
                className="group flex items-center justify-between gap-6 border-b border-indigo/15 py-5 transition-colors hover:bg-sable/25 md:py-6"
              >
                <div className="flex items-center gap-6">
                  <span className="label w-8 text-or">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="font-serif text-2xl text-indigo md:text-3xl">
                    {atelier.ville}
                  </span>
                </div>
                <div className="flex items-center gap-6">
                  <span className="hidden text-sm text-encre/50 sm:block">
                    {atelier.pays}
                  </span>
                  <span className="text-or transition-transform duration-300 group-hover:translate-x-1">
                    &rarr;
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Journal */}
      <section className="bg-sable/35 py-20 md:py-32">
        <div className="container-page">
          <Reveal>
            <SectionTitre
              label="Le Journal"
              titre="Ce qui se passe dans la Maison."
              href="/journal"
              lien="Lire le journal"
            />
          </Reveal>

          <div className="mt-10 grid gap-8 md:mt-14 md:grid-cols-3">
            {journal.slice(0, 3).map((article, index) => (
              <Reveal key={article.id} delay={index * 80}>
                <Link
                  href={`/journal/${article.slug}`}
                  className="group block"
                >
                  <div className="relative aspect-[3/2] overflow-hidden bg-sable">
                    <Image
                      src={article.image ?? "/images/slides/slide-01.webp"}
                      alt={article.titre}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <p className="label mt-5 text-or">
                    {article.categorie} - {formatDate(article.date)}
                  </p>
                  <h3 className="mt-3 font-serif text-2xl leading-tight text-indigo">
                    {article.titre}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-encre/60">
                    {article.extrait}
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Presse */}
      <section className="container-page py-20 md:py-32">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <Reveal>
            <SectionTitre
              label="Ils parlent de nous"
              titre="Un demi-siècle raconté par les autres."
              href="/maison/presse"
              lien="Toute la presse"
            />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-encre/60">
              Cent quatre retombées, de Ouagadougou à Abidjan, de la BBC à la
              presse panafricaine. Une mémoire à lire, à dater, à partager.
            </p>
          </Reveal>

          <div className="border-t border-indigo/15">
            {presse.slice(0, 5).map((article, index) => (
              <Reveal key={article.id} delay={index * 50}>
                <a
                  href={article.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex flex-col gap-1 border-b border-indigo/15 py-5 md:flex-row md:items-baseline md:justify-between md:gap-8"
                >
                  <div>
                    <p className="label text-or">{article.media}</p>
                    <p className="mt-2 font-serif text-xl leading-snug text-indigo group-hover:text-or">
                      {article.titre}
                    </p>
                  </div>
                  <span className="shrink-0 text-xs uppercase tracking-[0.14em] text-encre/40">
                    {article.rubrique}
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Passeport */}
      <section className="bg-encre py-20 text-ivoire md:py-32">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-24">
          <Reveal>
            <p className="label text-or">Le Passeport Pathé'O</p>
            <h2 className="titre-section mt-4">
              Chaque pièce a une histoire. Et un certificat.
            </h2>
            <p className="mt-6 max-w-lg text-sm leading-relaxed text-ivoire/65 md:text-base">
              Un numéro, une date, un atelier, la main qui a coupé et celle qui
              a cousu. Le Passeport relie la pièce à sa Fabrique et à la
              personne qui la porte. Un geste de transparence, et une raison de
              plus de transmettre.
            </p>
            <Link href="/passeport" className="btn btn-or mt-8">
              Découvrir le Passeport
            </Link>
          </Reveal>

          <Reveal delay={150}>
            <div className="relative mx-auto aspect-[1.45/1] w-full max-w-lg rotate-[-2deg] border border-or/40 bg-[#17251f] p-7 shadow-2xl md:p-9">
              <div className="flex items-start justify-between border-b border-or/25 pb-4">
                <div>
                  <p className="font-serif text-2xl text-ivoire">PATHÉ&apos;O</p>
                  <p className="label mt-1 text-[0.55rem] text-or">
                    Passeport de la Maison
                  </p>
                </div>
                <p className="label text-[0.55rem] text-ivoire/45">
                  N&deg; 1971-001
                </p>
              </div>
              <div className="mt-6 grid grid-cols-2 gap-6 text-sm">
                <div>
                  <p className="label text-[0.55rem] text-ivoire/40">Pièce</p>
                  <p className="mt-2 font-serif text-lg">Robe pagne tissé</p>
                </div>
                <div>
                  <p className="label text-[0.55rem] text-ivoire/40">Atelier</p>
                  <p className="mt-2 font-serif text-lg">Abidjan</p>
                </div>
                <div>
                  <p className="label text-[0.55rem] text-ivoire/40">Matière</p>
                  <p className="mt-2 font-serif text-lg">Faso Dan Fani</p>
                </div>
                <div>
                  <p className="label text-[0.55rem] text-ivoire/40">Année</p>
                  <p className="mt-2 font-serif text-lg">2026</p>
                </div>
              </div>
              <div className="mt-6 border-t border-or/25 pt-4">
                <p className="text-[0.65rem] leading-relaxed text-ivoire/45">
                  Ce certificat est un exemplaire de démonstration. Dans la
                  version finale, il sera relié à la commande et vérifiable.
                </p>
              </div>
              <div className="absolute -right-3 -top-3 flex h-14 w-14 items-center justify-center rounded-full border border-or/50 bg-[#17251f] text-[0.5rem] uppercase tracking-[0.12em] text-or">
                Maison
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
