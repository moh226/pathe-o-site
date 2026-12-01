import Image from "next/image";
import Link from "next/link";
import { AtelierForm } from "@/components/atelier-form";
import { Reveal } from "@/components/reveal";
import { getAteliers } from "@/lib/queries";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Le sur-mesure",
  description:
    "Composez une pièce Pathé'O sur-mesure : silhouette, matière, atelier, rendez-vous. Le sur-mesure à portée de clic.",
};

const etapes = [
  {
    numero: "01",
    titre: "Choisir",
    texte:
      "Une silhouette, une matière, une occasion. L'atelier vous conseille si vous hésitez.",
  },
  {
    numero: "02",
    titre: "Mesurer",
    texte:
      "Rendez-vous à l'atelier ou prise de mesures à distance, guidée pas à pas.",
  },
  {
    numero: "03",
    titre: "Essayer",
    texte:
      "Un premier essayage, des ajustements, puis la validation de la coupe.",
  },
  {
    numero: "04",
    titre: "Recevoir",
    texte:
      "La pièce est finie à la main, livrée ou retirée à l'atelier, avec son Passeport.",
  },
];

export default async function SurMesurePage() {
  const ateliers = await getAteliers();
  const villes = ateliers.map((atelier) => atelier.ville);

  return (
    <>
      <section className="relative flex min-h-[72svh] items-end overflow-hidden bg-vert text-ivoire">
        <Image
          src="/images/slides/slide-05.webp"
          alt="L'atelier de la Maison Pathé'O"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-encre/95 via-encre/40 to-encre/20" />
        <div className="container-page relative z-10 pb-12 pt-36 md:pb-16">
          <p className="label text-or">L&apos;Atelier</p>
          <h1 className="titre-fluide mt-5 max-w-4xl">
            Une pièce qui n&apos;existe qu&apos;une fois.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ivoire/70">
            Le sur-mesure est le cœur de la Maison. Ici, il devient simple :
            quelques choix, un rendez-vous, un fil qui ne se perd pas.
          </p>
        </div>
      </section>

      <section className="container-page py-20 md:py-28">
        <div className="grid gap-8 md:grid-cols-4">
          {etapes.map((etape, index) => (
            <Reveal key={etape.numero} delay={index * 70}>
              <div className="border-t border-indigo/20 pt-5">
                <p className="font-serif text-4xl text-or">{etape.numero}</p>
                <h2 className="mt-3 font-serif text-2xl text-indigo">
                  {etape.titre}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-encre/60">
                  {etape.texte}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="rendez-vous" className="bg-sable/35 py-20 md:py-28">
        <div className="container-page grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <p className="label text-or">Prendre rendez-vous</p>
            <h2 className="titre-section mt-4 text-indigo">
              Commencez par un fil.
            </h2>
            <p className="mt-6 max-w-md leading-relaxed text-encre/65">
              Remplissez ce formulaire. L&apos;atelier vous rappelle pour
              préciser le projet, le tissu et le créneau. Aucun engagement, aucun
              paiement à cette étape.
            </p>

            <div className="mt-8 border-t border-indigo/15 pt-6">
              <p className="label text-encre/40">Vous préférez WhatsApp ?</p>
              <a
                href="https://wa.me/22556767501?text=Bonjour%2C%20je%20souhaite%20un%20rendez-vous%20sur-mesure."
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline mt-4"
              >
                Écrire à l&apos;atelier
              </a>
            </div>

            <div className="mt-8 text-sm text-encre/55">
              <p>Maison Pathé&apos;O</p>
              <p className="mt-1">Abidjan, Côte d&apos;Ivoire</p>
              <a
                href="mailto:patheo@patheo.fr"
                className="mt-1 block hover:text-or"
              >
                patheo@patheo.fr
              </a>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <AtelierForm villes={villes} />
          </Reveal>
        </div>
      </section>

      <section className="container-page py-20 md:py-28">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-20">
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden bg-sable">
              <Image
                src="/images/slides/slide-06.webp"
                alt="Tissu et mesure dans l'atelier"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={80}>
            <p className="label text-or">Le Passeport</p>
            <h2 className="mt-3 font-serif text-4xl leading-[1.02] text-indigo md:text-5xl">
              La pièce garde la mémoire de sa fabrication.
            </h2>
            <p className="mt-6 leading-relaxed text-encre/65">
              Chaque pièce sur-mesure peut recevoir un Passeport Pathé&apos;O :
              un certificat numérique avec l&apos;atelier, la matière, la date
              et le numéro de la pièce. Un objet de transmission.
            </p>
            <Link href="/passeport" className="btn btn-primary mt-8">
              Découvrir le Passeport
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
