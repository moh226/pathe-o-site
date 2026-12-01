"use client";

import { useState } from "react";
import { formatPrix } from "@/lib/format";

const tailles = ["XS", "S", "M", "L", "XL", "Sur-mesure"];

export function AddToCart({
  slug,
  nom,
  prix,
  image,
}: {
  slug: string;
  nom: string;
  prix: number | null;
  image: string;
}) {
  const [taille, setTaille] = useState<string>("M");
  const [ajoute, setAjoute] = useState(false);

  const ajouter = () => {
    if (prix === null) {
      window.location.href = "/sur-mesure#rendez-vous";
      return;
    }

    try {
      const raw = window.localStorage.getItem("patheo-panier");
      const items = raw
        ? (JSON.parse(raw) as Array<{
            slug: string;
            nom: string;
            prix: number;
            image: string;
            taille: string;
            quantite: number;
          }>)
        : [];

      const existant = items.find(
        (item) => item.slug === slug && item.taille === taille,
      );

      if (existant) {
        existant.quantite += 1;
      } else {
        items.push({ slug, nom, prix, image, taille, quantite: 1 });
      }

      window.localStorage.setItem("patheo-panier", JSON.stringify(items));
      window.dispatchEvent(new Event("patheo:panier"));
      setAjoute(true);
      window.setTimeout(() => setAjoute(false), 2500);
    } catch {
      // Stockage indisponible : le prototype reste consultable.
    }
  };

  return (
    <div>
      <div className="flex items-baseline justify-between gap-6">
        <p className="label text-encre/50">Taille</p>
        <p className="text-sm text-encre/50">{formatPrix(prix)}</p>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {tailles.map((valeur) => (
          <button
            key={valeur}
            type="button"
            onClick={() => setTaille(valeur)}
            aria-pressed={taille === valeur}
            className={
              taille === valeur
                ? "min-h-11 border border-indigo bg-indigo px-4 text-xs font-semibold uppercase tracking-[0.12em] text-ivoire"
                : "min-h-11 border border-indigo/20 px-4 text-xs font-semibold uppercase tracking-[0.12em] text-indigo hover:border-indigo"
            }
          >
            {valeur}
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={ajouter}
        className="btn btn-primary mt-6 w-full"
      >
        {ajoute
          ? "Ajouté au panier"
          : prix === null
            ? "Demander un devis"
            : "Ajouter au panier"}
      </button>

      <p className="mt-3 text-center text-xs leading-relaxed text-encre/45">
        {taille === "Sur-mesure"
          ? "Un rendez-vous sera proposé avec l'atelier pour prendre les mesures."
          : "Livraison offerte à Abidjan. Retours sous 14 jours."}
      </p>
    </div>
  );
}
