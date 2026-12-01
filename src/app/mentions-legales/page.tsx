export const metadata = {
  title: "Mentions légales",
};

export default function MentionsPage() {
  return (
    <section className="container-page max-w-3xl pb-24 pt-32 md:pt-40">
      <p className="label text-or">Informations légales</p>
      <h1 className="titre-section mt-4 text-indigo">Mentions légales</h1>

      <div className="mt-10 space-y-8 text-sm leading-relaxed text-encre/70">
        <div>
          <h2 className="font-serif text-2xl text-indigo">Éditeur</h2>
          <p className="mt-3">
            Maison Pathé&apos;O, Abidjan, Côte d&apos;Ivoire. Contact :
            patheo@patheo.fr, +225 56 76 75 01.
          </p>
        </div>
        <div>
          <h2 className="font-serif text-2xl text-indigo">
            Hébergement et données
          </h2>
          <p className="mt-3">
            Ce prototype est hébergé localement. La version finale précisera
            l&apos;hébergeur, le lieu de stockage des fichiers (Silo) et les
            durées de conservation.
          </p>
        </div>
        <div>
          <h2 className="font-serif text-2xl text-indigo">
            Propriété intellectuelle
          </h2>
          <p className="mt-3">
            Les photographies, textes et éléments graphiques présentés ici
            appartiennent à la Maison Pathé&apos;O ou sont utilisés à titre de
            démonstration. Toute reproduction est interdite sans autorisation.
          </p>
        </div>
        <div>
          <h2 className="font-serif text-2xl text-indigo">Prototype</h2>
          <p className="mt-3">
            Les prix, disponibilités et contenus de ce prototype sont
            indicatifs. Aucun paiement réel n&apos;est effectué.
          </p>
        </div>
      </div>
    </section>
  );
}
