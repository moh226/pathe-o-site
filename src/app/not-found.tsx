import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[70svh] flex-col justify-center pb-24 pt-32">
      <p className="label text-or">404</p>
      <h1 className="titre-section mt-4 max-w-2xl text-indigo">
        Ce fil ne mène nulle part.
      </h1>
      <p className="mt-5 max-w-xl leading-relaxed text-encre/60">
        La page demandée n&apos;existe pas ou a été déplacée. Revenez à
        l&apos;accueil ou parcourez les collections.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className="btn btn-primary">
          Retour à l&apos;accueil
        </Link>
        <Link href="/collections" className="btn btn-outline">
          Voir les collections
        </Link>
      </div>
    </section>
  );
}
