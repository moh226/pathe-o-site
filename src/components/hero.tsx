import Image from "next/image";
import Link from "next/link";

export function Hero({
  image,
  titre,
  sousTitre,
}: {
  image: string;
  titre?: string;
  sousTitre?: string;
}) {
  return (
    <section className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-indigo text-ivoire">
      <Image
        src={image}
        alt="Silhouette de la Maison Pathé'O"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-indigo/95 via-indigo/35 to-indigo/30" />
      <div className="absolute inset-0 bg-gradient-to-r from-indigo/50 via-transparent to-transparent" />

      <div className="container-page relative z-10 pb-10 pt-40 md:pb-14">
        <div className="flex items-center gap-4">
          <span className="h-px w-10 bg-or" />
          <p className="label text-or">Depuis 1971</p>
        </div>

        <h1 className="titre-fluide mt-6 max-w-5xl">
          {titre ?? "Le fil d'une élégance africaine."}
        </h1>

        <div className="mt-8 grid gap-8 border-t border-ivoire/20 pt-6 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="max-w-xl text-base leading-relaxed text-ivoire/75 md:text-lg">
              {sousTitre ??
                "Maison Pathé'O. Abidjan, Ouagadougou, et onze pays. Des pièces taillées à la main, une histoire qui se transmet."}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/collections" className="btn btn-clair">
                Découvrir les collections
              </Link>
              <Link
                href="/sur-mesure"
                className="btn border border-ivoire/45 text-ivoire hover:bg-ivoire hover:text-indigo"
              >
                Entrer dans l&apos;atelier
              </Link>
            </div>
          </div>

          <div className="hidden items-end gap-8 text-right md:flex">
            <div>
              <p className="font-serif text-4xl">11</p>
              <p className="label mt-1 text-ivoire/55">Pays</p>
            </div>
            <div>
              <p className="font-serif text-4xl">50</p>
              <p className="label mt-1 text-ivoire/55">Ans de gestes</p>
            </div>
            <div>
              <p className="font-serif text-4xl">49</p>
              <p className="label mt-1 text-ivoire/55">Pièces</p>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 border-t border-ivoire/15">
        <div className="container-page flex flex-wrap items-center justify-between gap-3 py-4 text-[0.62rem] uppercase tracking-[0.16em] text-ivoire/50">
          <span>Abidjan</span>
          <span>Ouagadougou</span>
          <span>Dakar</span>
          <span>Douala</span>
          <span>Kinshasa</span>
          <span>Pointe-à-Pitre</span>
          <span className="hidden sm:inline">et au-delà</span>
        </div>
      </div>
    </section>
  );
}
