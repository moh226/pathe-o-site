import Image from "next/image";
import Link from "next/link";
import { PasseportVerification } from "@/components/passeport-verification";
import { Reveal } from "@/components/reveal";

export const metadata = {
  title: "Le Passeport Pathé'O",
  description:
    "Le Passeport Pathé'O relie chaque pièce à son atelier, sa matière et sa date. Un certificat numérique de la Maison.",
};

const donnees = [
  ["Le numéro", "Un identifiant unique, inscrit dans le registre de la Maison."],
  ["L'atelier", "La ville où la pièce a été coupée, assemblée et finie."],
  ["La matière", "Le tissu, son origine, sa référence."],
  ["La date", "Le jour où la pièce a quitté l'atelier."],
];

const etapes = [
  {
    numero: "01",
    titre: "La commande",
    texte:
      "La pièce est enregistrée dans le registre de la Maison, avec son numéro.",
  },
  {
    numero: "02",
    titre: "L'atelier",
    texte:
      "Le tailleur renseigne la matière, les étapes et la date de finition.",
  },
  {
    numero: "03",
    titre: "Le Passeport",
    texte:
      "Le client reçoit un certificat numérique, consultable et transmissible.",
  },
];

export default function PasseportPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#10201a] py-24 text-ivoire md:py-36">
        <Image
          src="/images/slides/slide-07.webp"
          alt="Tissu de la Maison Pathé'O"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#10201a] via-[#10201a]/90 to-[#10201a]/40" />
        <div className="container-page relative z-10 grid items-center gap-14 lg:grid-cols-[1fr_0.9fr] lg:gap-24">
          <div>
            <p className="label text-or">Le Passeport Pathé&apos;O</p>
            <h1 className="titre-fluide mt-5 max-w-3xl">
              Chaque pièce a une histoire. Et un certificat.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ivoire/65">
              Un numéro, une date, un atelier, la main qui a coupé et celle qui
              a cousu. Le Passeport relie la pièce à sa fabrication et à la
              personne qui la porte.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/sur-mesure" className="btn btn-or">
                Composer une pièce
              </Link>
              <Link
                href="/contact"
                className="btn border border-ivoire/40 text-ivoire hover:bg-ivoire hover:text-[#10201a]"
              >
                Poser une question
              </Link>
            </div>
          </div>

          <Reveal delay={120}>
            <div className="relative mx-auto aspect-[1.45/1] w-full max-w-lg rotate-[1.5deg] border border-or/40 bg-[#17251f] p-7 shadow-2xl md:p-9">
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
                  Exemplaire de démonstration. Dans la version finale, le
                  certificat sera relié à la commande et vérifiable.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="container-page py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <Reveal>
            <p className="label text-or">Ce que contient le Passeport</p>
            <h2 className="titre-section mt-4 text-indigo">
              Quatre informations, une preuve.
            </h2>
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-2">
            {donnees.map(([titre, texte], index) => (
              <Reveal key={titre} delay={index * 60}>
                <div className="border-t border-indigo/20 pt-5">
                  <p className="font-serif text-xl text-indigo">{titre}</p>
                  <p className="mt-3 text-sm leading-relaxed text-encre/60">
                    {texte}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-sable/35 py-20 md:py-28">
        <div className="container-page">
          <Reveal>
            <p className="label text-or">Comment ça marche</p>
            <h2 className="titre-section mt-4 max-w-3xl text-indigo">
              De l&apos;atelier à la transmission.
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {etapes.map((etape, index) => (
              <Reveal key={etape.numero} delay={index * 70}>
                <div className="border-t border-indigo/20 pt-5">
                  <p className="font-serif text-4xl text-or">{etape.numero}</p>
                  <h3 className="mt-3 font-serif text-2xl text-indigo">
                    {etape.titre}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-encre/60">
                    {etape.texte}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-20 md:py-28">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-20">
          <Reveal>
            <p className="label text-or">Démonstration</p>
            <h2 className="mt-3 font-serif text-4xl leading-[1.02] text-indigo md:text-5xl">
              Vérifiez un Passeport.
            </h2>
            <p className="mt-5 max-w-lg leading-relaxed text-encre/65">
              Dans la version finale, la vérification interroge le registre de
              la Maison. Ici, elle montre le principe avec un numéro de
              démonstration.
            </p>
          </Reveal>
          <Reveal delay={100}>
            <PasseportVerification />
          </Reveal>
        </div>
      </section>
    </>
  );
}
