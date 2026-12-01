import Link from "next/link";
import { Accordion } from "@/components/accordion";
import { ContactForm } from "@/components/contact-form";
import { Reveal } from "@/components/reveal";

export const metadata = {
  title: "Contact",
  description:
    "Contacter la Maison Pathé'O : sur-mesure, commandes, presse, partenariats. Abidjan, Côte d'Ivoire.",
};

export default function ContactPage() {
  return (
    <>
      <section className="container-page pb-12 pt-32 md:pb-16 md:pt-40">
        <p className="label text-or">Contact</p>
        <h1 className="titre-fluide mt-4 max-w-4xl text-indigo">
          Parlons de votre pièce.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-encre/65">
          Une question, un projet sur-mesure, une commande, une demande presse.
          L&apos;atelier vous répond.
        </p>
      </section>

      <section className="container-page pb-24 md:pb-32">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal>
            <div className="space-y-8">
              <div>
                <p className="label text-encre/40">La Maison</p>
                <p className="mt-3 font-serif text-2xl text-indigo">
                  Abidjan, Côte d&apos;Ivoire
                </p>
                <p className="mt-2 text-sm leading-relaxed text-encre/55">
                  Siège et atelier principal. Rendez-vous du lundi au samedi,
                  9h - 19h.
                </p>
              </div>

              <div className="border-t border-indigo/15 pt-6">
                <p className="label text-encre/40">Écrire</p>
                <a
                  href="mailto:patheo@patheo.fr"
                  className="mt-3 block font-serif text-xl text-indigo hover:text-or"
                >
                  patheo@patheo.fr
                </a>
              </div>

              <div className="border-t border-indigo/15 pt-6">
                <p className="label text-encre/40">Appeler / WhatsApp</p>
                <a
                  href="tel:+22556767501"
                  className="mt-3 block font-serif text-xl text-indigo hover:text-or"
                >
                  +225 56 76 75 01
                </a>
                <a
                  href="tel:+22521240096"
                  className="mt-1 block text-sm text-encre/55 hover:text-or"
                >
                  +225 21 24 00 96
                </a>
              </div>

              <div className="border-t border-indigo/15 pt-6">
                <p className="label text-encre/40">Ateliers</p>
                <p className="mt-3 text-sm leading-relaxed text-encre/55">
                  Onze pays. Retrouvez l&apos;atelier le plus proche.
                </p>
                <Link href="/ateliers" className="btn btn-outline mt-4">
                  Voir les ateliers
                </Link>
              </div>

              <div className="border-t border-indigo/15 pt-6">
                <p className="label text-encre/40">Presse</p>
                <p className="mt-3 text-sm leading-relaxed text-encre/55">
                  Pour toute demande presse, utilisez le formulaire avec le sujet
                  « Presse ».
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="bg-sable/30 p-6 md:p-10">
              <h2 className="font-serif text-3xl text-indigo">
                Écrire à la Maison
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-encre/55">
                Les champs marqués sont nécessaires pour vous répondre.
              </p>
              <div className="mt-7">
                <ContactForm />
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-20 grid gap-10 lg:grid-cols-[0.6fr_1.4fr] lg:gap-20">
          <Reveal>
            <p className="label text-or">Questions fréquentes</p>
            <h2 className="mt-3 font-serif text-3xl text-indigo md:text-4xl">
              Avant d&apos;écrire.
            </h2>
          </Reveal>
          <Reveal delay={80}>
            <div>
              <Accordion titre="Comment fonctionne le sur-mesure ?" ouvert>
                <p>
                  Vous choisissez une silhouette et une matière, puis vous
                  demandez un rendez-vous. L&apos;atelier prend les mesures,
                  propose un premier essayage et ajuste la pièce. Le délai
                  dépend de la complexité et de l&apos;atelier.
                </p>
              </Accordion>
              <Accordion titre="Livrez-vous en dehors des onze pays ?">
                <p>
                  Oui, sur demande. Les tarifs et les délais sont confirmés par
                  l&apos;atelier avant la commande.
                </p>
              </Accordion>
              <Accordion titre="Puis-je acheter une pièce déjà prête ?">
                <p>
                  Oui. Les pièces du catalogue sont disponibles en tailles
                  standard. Certaines pièces uniques ne sont proposées
                  qu&apos;en sur-mesure.
                </p>
              </Accordion>
              <Accordion titre="Comment vérifier un Passeport ?">
                <p>
                  Rendez-vous sur la page Passeport, saisissez le numéro de la
                  pièce. Le certificat affiche l&apos;atelier, la matière et la
                  date de finition.
                </p>
              </Accordion>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
