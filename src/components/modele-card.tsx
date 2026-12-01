import Image from "next/image";
import Link from "next/link";
import { formatPrix } from "@/lib/format";

type ModeleCarte = {
  slug: string;
  nom: string;
  image: string;
  categorie: string;
  type: string;
  matiere: string | null;
  prix: number | null;
};

export function ModeleCard({
  modele,
  priorite = false,
}: {
  modele: ModeleCarte;
  priorite?: boolean;
}) {
  return (
    <Link
      href={`/collections/${modele.categorie}/${modele.slug}`}
      className="carte-modele group block"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-sable">
        <Image
          src={modele.image}
          alt={modele.nom}
          fill
          priority={priorite}
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover"
        />
        <span className="label absolute left-3 top-3 bg-ivoire/95 px-2.5 py-1.5 text-[0.55rem] text-indigo">
          {modele.type}
        </span>
        <span className="absolute bottom-0 left-0 right-0 flex translate-y-full items-center justify-between bg-indigo/90 px-4 py-3 text-ivoire transition-transform duration-300 group-hover:translate-y-0">
          <span className="label text-[0.55rem]">Voir la pièce</span>
          <span aria-hidden="true">+</span>
        </span>
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="font-serif text-lg leading-tight md:text-xl">
            {modele.nom}
          </h3>
          <p className="mt-1 text-xs uppercase tracking-[0.12em] text-encre/45">
            {modele.matiere ?? "Maison Pathé'O"}
          </p>
        </div>
        <p className="shrink-0 text-sm text-encre/75">
          {formatPrix(modele.prix)}
        </p>
      </div>
    </Link>
  );
}
