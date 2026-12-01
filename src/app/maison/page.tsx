import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { getChapitres, getPersonnalites } from "@/lib/queries";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "La Maison",
  description:
    "Depuis 1971, la Maison Pathé'O tisse une élégance africaine entre Abidjan, Ouagadougou et onze pays.",
};

const engagements = [
  {
    titre: "La main",
    texte:
      "Chaque pièce passe par des mains. Coupe, montage, finition : le geste reste au centre, même quand la production grandit.",
  },
  {
    titre: "La matière",
    texte:
      "Pagne tissé, lin tissé, voile de coton, Mougouba. Les tissus sont choisis pour leur tenue, leur tombé et leur histoire.",
  },
  {
    titre: "La transmission",
    texte:
      "Former, documenter, transmettre. La Maison prépare la suite en gardant la mémoire de ce qui a été fait.",
  },
];

export default async function MaisonPage() {
  const [chapitres, personnalites] = await Promise.all([
    getChapitres(),
    getPersonnalites(),
  ]);

  return (
    <>
      <section className="relative flex min-h-[70svh] items-end overflow-hidden bg-indigo text-ivoire">
        <Image
          src="/images/slides/slide-02.webp"
          alt="La Maison Pathé'O"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-indigo/95 via-indigo/40 to-indigo/20" />
        <div className="container-page relative z-10 pb-12 pt-36 md:pb-16">
          <p className="label text-or">La Maison</p>
          <h1 className="titre-fluide mt-5 max-w-4xl">
            Depuis 1971, le fil d&apos;une élégance africaine.
          </h1>
        </div>
      </section>

      <section className="container-page py-20 md:py-32">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <Reveal>
            <p className="label text-or">Notre histoire</p>
            <h2 className="titre-section mt-4 text-indigo">
              Une maison, une main, une continuité.
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="text-xl leading-relaxed text-encre/80 md:text-2xl">
              Pathé&apos;O est né à Ouagadougou, a appris le métier de tailleur,
              puis a ouvert son atelier à Abidjan en 1971. Depuis, la Maison
              habille des générations, des chefs d&apos;État, des artistes, des
              femmes et des hommes qui viennent chercher une coupe juste.
            </p>
            <p className="mt-6 max-w-xl leading-relaxed text-encre/60">
              Ce qui distingue la Maison, ce n&apos;est pas une saison ni un
              motif. C&apos;est une manière de faire : prendre le temps de la
              mesure, respecter le tissu, ajuster jusqu&apos;à ce que la pièce
              tombe juste. Un demi-siècle plus tard, le geste est le même.
            </p>
          </Reveal>
        </div>
      </section>

      <section id="le-fil" className="bg-sable/35 py-20 md:py-32">
        <div className="container-page">
          <Reveal>
            <p className="label text-or">Le Fil</p>
            <h2 className="titre-section mt-4 max-w-3xl text-indigo">
              Huit chapitres, une même ligne.
            </h2>
          </Reveal>

          <div className="mt-14 border-t border-indigo/15">
            {chapitres.map((chapitre, index) => (
              <Reveal key={chapitre.id} delay={index * 40}>
                <article className="grid gap-6 border-b border-indigo/15 py-8 md:grid-cols-[10rem_1fr_16rem] md:items-start md:gap-10 md:py-12">
                  <p className="font-serif text-4xl text-or md:text-5xl">
                    {chapitre.annee}
                  </p>
                  <div>
                    <h3 className="font-serif text-2xl leading-tight text-indigo md:text-3xl">
                      {chapitre.titre}
                    </h3>
                    <p className="mt-3 max-w-2xl leading-relaxed text-encre/65">
                      {chapitre.texte}
                    </p>
                  </div>
                  <div className="relative aspect-[4/3] overflow-hidden bg-sable md:aspect-[4/3]">
                    <Image
                      src={chapitre.image ?? "/images/slides/slide-01.webp"}
                      alt={chapitre.titre}
                      fill
                      sizes="(max-width: 768px) 100vw, 16rem"
                      className="object-cover"
                    />
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-20 md:py-32">
        <div className="grid gap-10 md:grid-cols-3">
          {engagements.map((engagement, index) => (
            <Reveal key={engagement.titre} delay={index * 80}>
              <div className="border-t border-indigo/20 pt-6">
                <p className="label text-or">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-4 font-serif text-3xl text-indigo">
                  {engagement.titre}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-encre/60">
                  {engagement.texte}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-indigo py-20 text-ivoire md:py-32">
        <div className="container-page">
          <Reveal>
            <p className="label text-or">Les personnalités</p>
            <h2 className="titre-section mt-4 max-w-3xl">
              Des visages qui ont porté le fil.
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-ivoire/60">
              Des archives de la Maison, à documenter avec les noms, les
              contextes et les crédits. Une mémoire à compléter ensemble.
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-5 md:gap-4">
            {personnalites.map((personne, index) => (
              <Reveal key={personne.id} delay={(index % 5) * 50}>
                <figure className="group">
                  <div className="relative aspect-[4/5] overflow-hidden bg-indigo/40">
                    <Image
                      src={personne.image}
                      alt={personne.nom}
                      fill
                      sizes="(max-width: 768px) 50vw, 20vw"
                      className="object-cover opacity-90 transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <figcaption className="mt-3">
                    <p className="font-serif text-lg">{personne.nom}</p>
                    <p className="mt-1 text-xs text-ivoire/45">
                      {personne.contexte}
                    </p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-20 md:py-32">
        <div className="flex flex-col items-start justify-between gap-8 border-t border-indigo/15 pt-10 md:flex-row md:items-end">
          <div>
            <p className="label text-or">Continuer</p>
            <h2 className="mt-3 max-w-2xl font-serif text-4xl leading-[1.02] text-indigo md:text-5xl">
              L&apos;histoire s&apos;écrit aussi dans les ateliers.
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/ateliers" className="btn btn-primary">
              Voir les ateliers
            </Link>
            <Link href="/maison/presse" className="btn btn-outline">
              Lire la presse
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
