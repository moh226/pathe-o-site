import Link from "next/link";
import { NewsletterForm } from "@/components/newsletter-form";

const colonnes = [
  {
    titre: "La Maison",
    liens: [
      { href: "/maison", label: "Notre histoire" },
      { href: "/maison#le-fil", label: "Le Fil" },
      { href: "/journal", label: "Journal" },
      { href: "/maison/presse", label: "Presse" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    titre: "Collections",
    liens: [
      { href: "/collections/femme", label: "Femme" },
      { href: "/collections/homme", label: "Homme" },
      { href: "/collections/unisexe", label: "Pièces mixtes" },
      { href: "/sur-mesure", label: "Sur-mesure" },
      { href: "/passeport", label: "Le Passeport" },
    ],
  },
  {
    titre: "Services",
    liens: [
      { href: "/ateliers", label: "Ateliers et boutiques" },
      { href: "/sur-mesure#rendez-vous", label: "Prendre rendez-vous" },
      { href: "/panier", label: "Panier" },
      { href: "/recherche", label: "Recherche" },
      { href: "/contact", label: "Service client" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="bg-indigo text-ivoire">
      <div className="container-page py-16 md:py-24">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="label text-or">La lettre de la Maison</p>
            <h2 className="mt-4 max-w-xl font-serif text-4xl leading-[1.05] md:text-5xl">
              Recevez le fil, de temps en temps.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-ivoire/65">
              Nouvelles pièces, rendez-vous d&apos;atelier, archives. Pas de
              bruit, quelques nouvelles qui comptent.
            </p>
            <NewsletterForm />
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {colonnes.map((colonne) => (
              <div key={colonne.titre}>
                <p className="label text-ivoire/45">{colonne.titre}</p>
                <ul className="mt-4 space-y-2.5 text-sm text-ivoire/80">
                  {colonne.liens.map((lien) => (
                    <li key={lien.href}>
                      <Link
                        href={lien.href}
                        className="transition-colors hover:text-or"
                      >
                        {lien.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-6 border-t border-ivoire/15 pt-8 text-sm text-ivoire/60 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-serif text-2xl text-ivoire">Maison Pathé&apos;O</p>
            <p className="mt-2 max-w-sm leading-relaxed">
              Abidjan, Côte d&apos;Ivoire. Depuis 1971, le fil d&apos;une
              élégance africaine.
            </p>
          </div>
          <div className="flex flex-col gap-3 md:items-end">
            <div className="flex flex-wrap gap-x-5 gap-y-2">
              <a href="mailto:patheo@patheo.fr" className="hover:text-or">
                patheo@patheo.fr
              </a>
              <a href="tel:+22556767501" className="hover:text-or">
                +225 56 76 75 01
              </a>
            </div>
            <div className="flex flex-wrap gap-x-5 gap-y-2">
              <Link href="/mentions-legales" className="hover:text-or">
                Mentions légales
              </Link>
              <Link href="/confidentialite" className="hover:text-or">
                Confidentialité
              </Link>
              <span>Prototype, prix indicatifs</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
