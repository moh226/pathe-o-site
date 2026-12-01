"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { formatPrix } from "@/lib/format";

type Ligne = {
  slug: string;
  nom: string;
  prix: number;
  image: string;
  taille: string;
  quantite: number;
};

const CLE = "patheo-panier";

export default function PanierPage() {
  const [lignes, setLignes] = useState<Ligne[]>([]);
  const [pret, setPret] = useState(false);
  const [etat, setEtat] = useState<"panier" | "envoi" | "confirme">("panier");
  const [reference, setReference] = useState("");
  const [erreur, setErreur] = useState("");
  const [formulaire, setFormulaire] = useState({
    nom: "",
    email: "",
    telephone: "",
    pays: "Côte d'Ivoire",
  });

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(CLE);
      setLignes(raw ? (JSON.parse(raw) as Ligne[]) : []);
    } catch {
      setLignes([]);
    }
    setPret(true);
  }, []);

  const enregistrer = (nouvelles: Ligne[]) => {
    setLignes(nouvelles);
    window.localStorage.setItem(CLE, JSON.stringify(nouvelles));
    window.dispatchEvent(new Event("patheo:panier"));
  };

  const changerQuantite = (slug: string, taille: string, delta: number) => {
    const nouvelles = lignes
      .map((ligne) =>
        ligne.slug === slug && ligne.taille === taille
          ? { ...ligne, quantite: Math.max(0, ligne.quantite + delta) }
          : ligne,
      )
      .filter((ligne) => ligne.quantite > 0);
    enregistrer(nouvelles);
  };

  const retirer = (slug: string, taille: string) => {
    enregistrer(
      lignes.filter(
        (ligne) => !(ligne.slug === slug && ligne.taille === taille),
      ),
    );
  };

  const total = useMemo(
    () => lignes.reduce((somme, ligne) => somme + ligne.prix * ligne.quantite, 0),
    [lignes],
  );

  const commander = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErreur("");
    setEtat("envoi");

    try {
      const response = await fetch("/api/commande", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formulaire, lignes }),
      });

      const data = (await response.json()) as {
        reference?: string;
        error?: string;
      };

      if (!response.ok || !data.reference) {
        throw new Error(data.error ?? "Commande impossible.");
      }

      setReference(data.reference);
      setEtat("confirme");
      enregistrer([]);
    } catch (error) {
      setErreur(
        error instanceof Error
          ? error.message
          : "La commande n'a pas pu être enregistrée.",
      );
      setEtat("panier");
    }
  };

  if (!pret) {
    return (
      <section className="container-page pb-24 pt-36">
        <p className="text-encre/50">Chargement du panier...</p>
      </section>
    );
  }

  if (etat === "confirme") {
    return (
      <section className="container-page pb-24 pt-36 md:pt-44">
        <p className="label text-or">Commande enregistrée</p>
        <h1 className="titre-section mt-4 max-w-3xl text-indigo">
          Merci. Le fil est lancé.
        </h1>
        <p className="mt-6 max-w-xl leading-relaxed text-encre/65">
          Votre commande de démonstration porte la référence{" "}
          <strong className="text-indigo">{reference}</strong>. Aucun paiement
          n&apos;a été effectué : ce prototype montre le parcours, pas une
          transaction réelle. L&apos;atelier vous contactera pour la suite.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/collections" className="btn btn-primary">
            Continuer la visite
          </Link>
          <Link href="/sur-mesure" className="btn btn-outline">
            Parler à l&apos;atelier
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="container-page pb-24 pt-36 md:pb-32 md:pt-44">
      <p className="label text-or">Votre panier</p>
      <h1 className="titre-section mt-4 text-indigo">
        {lignes.length === 0 ? "Le panier est vide." : "Les pièces choisies."}
      </h1>

      {lignes.length === 0 ? (
        <div className="mt-8 max-w-xl">
          <p className="leading-relaxed text-encre/65">
            Parcourez les collections, ajoutez une pièce, ou composez un
            sur-mesure avec l&apos;atelier.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/collections" className="btn btn-primary">
              Voir les collections
            </Link>
            <Link href="/sur-mesure" className="btn btn-outline">
              Composer une pièce
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-12 grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
          <div>
            <div className="border-t border-indigo/15">
              {lignes.map((ligne) => (
                <div
                  key={`${ligne.slug}-${ligne.taille}`}
                  className="flex gap-5 border-b border-indigo/15 py-6"
                >
                  <div className="relative h-32 w-24 shrink-0 overflow-hidden bg-sable">
                    <Image
                      src={ligne.image}
                      alt={ligne.nom}
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between gap-4">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-serif text-xl leading-tight text-indigo">
                          {ligne.nom}
                        </p>
                        <p className="mt-1 text-xs uppercase tracking-[0.12em] text-encre/45">
                          Taille {ligne.taille}
                        </p>
                      </div>
                      <p className="shrink-0 text-sm">
                        {formatPrix(ligne.prix * ligne.quantite)}
                      </p>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center border border-indigo/20">
                        <button
                          type="button"
                          onClick={() =>
                            changerQuantite(ligne.slug, ligne.taille, -1)
                          }
                          className="flex h-9 w-9 items-center justify-center hover:bg-sable/50"
                          aria-label="Diminuer la quantité"
                        >
                          -
                        </button>
                        <span className="w-8 text-center text-sm">
                          {ligne.quantite}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            changerQuantite(ligne.slug, ligne.taille, 1)
                          }
                          className="flex h-9 w-9 items-center justify-center hover:bg-sable/50"
                          aria-label="Augmenter la quantité"
                        >
                          +
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => retirer(ligne.slug, ligne.taille)}
                        className="text-xs uppercase tracking-[0.12em] text-encre/45 underline-offset-4 hover:text-brique hover:underline"
                      >
                        Retirer
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex items-center justify-between">
              <span className="label text-indigo">Total</span>
              <span className="font-serif text-2xl text-indigo">
                {formatPrix(total)}
              </span>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-encre/45">
              Prototype : aucun paiement réel. La commande est enregistrée dans
              la base de démonstration.
            </p>
          </div>

          <form onSubmit={commander} className="bg-sable/30 p-6 md:p-8">
            <h2 className="font-serif text-2xl text-indigo">
              Finaliser la commande
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-encre/55">
              Nous vous contactons pour confirmer la taille, la livraison et le
              paiement.
            </p>

            <div className="mt-6 space-y-5">
              <div>
                <label htmlFor="nom" className="label text-encre/50">
                  Nom complet
                </label>
                <input
                  id="nom"
                  required
                  value={formulaire.nom}
                  onChange={(event) =>
                    setFormulaire({
                      ...formulaire,
                      nom: event.target.value,
                    })
                  }
                  className="champ"
                />
              </div>
              <div>
                <label htmlFor="email" className="label text-encre/50">
                  E-mail
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={formulaire.email}
                  onChange={(event) =>
                    setFormulaire({
                      ...formulaire,
                      email: event.target.value,
                    })
                  }
                  className="champ"
                />
              </div>
              <div>
                <label htmlFor="telephone" className="label text-encre/50">
                  Téléphone
                </label>
                <input
                  id="telephone"
                  value={formulaire.telephone}
                  onChange={(event) =>
                    setFormulaire({
                      ...formulaire,
                      telephone: event.target.value,
                    })
                  }
                  className="champ"
                />
              </div>
              <div>
                <label htmlFor="pays" className="label text-encre/50">
                  Pays de livraison
                </label>
                <select
                  id="pays"
                  value={formulaire.pays}
                  onChange={(event) =>
                    setFormulaire({
                      ...formulaire,
                      pays: event.target.value,
                    })
                  }
                  className="champ bg-transparent"
                >
                  {[
                    "Côte d'Ivoire",
                    "Burkina Faso",
                    "Sénégal",
                    "Cameroun",
                    "Mali",
                    "Togo",
                    "Gabon",
                    "R.D. Congo",
                    "Congo",
                    "Angola",
                    "Guadeloupe",
                    "France",
                    "Autre",
                  ].map((pays) => (
                    <option key={pays} value={pays}>
                      {pays}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {erreur && (
              <p className="mt-4 text-sm text-brique" role="alert">
                {erreur}
              </p>
            )}

            <button
              type="submit"
              disabled={etat === "envoi"}
              className="btn btn-primary mt-7 w-full disabled:opacity-50"
            >
              {etat === "envoi" ? "Enregistrement..." : "Valider la commande"}
            </button>
            <p className="mt-3 text-center text-xs text-encre/45">
              Aucun paiement ne sera demandé.
            </p>
          </form>
        </div>
      )}
    </section>
  );
}
