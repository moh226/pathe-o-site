export const metadata = {
  title: "Confidentialité",
};

export default function ConfidentialitePage() {
  return (
    <section className="container-page max-w-3xl pb-24 pt-32 md:pt-40">
      <p className="label text-or">Données personnelles</p>
      <h1 className="titre-section mt-4 text-indigo">Confidentialité</h1>

      <div className="mt-10 space-y-8 text-sm leading-relaxed text-encre/70">
        <div>
          <h2 className="font-serif text-2xl text-indigo">
            Ce que ce prototype enregistre
          </h2>
          <p className="mt-3">
            Les formulaires de contact, de sur-mesure et de commande
            enregistrent les informations saisies dans une base locale de
            démonstration. Aucun e-mail n&apos;est envoyé, aucun paiement
            n&apos;est traité.
          </p>
        </div>
        <div>
          <h2 className="font-serif text-2xl text-indigo">Panier</h2>
          <p className="mt-3">
            Le panier est stocké dans le navigateur (localStorage). Il
            n&apos;est pas transmis tant que vous ne validez pas la commande de
            démonstration.
          </p>
        </div>
        <div>
          <h2 className="font-serif text-2xl text-indigo">Vos droits</h2>
          <p className="mt-3">
            Pour toute question ou demande de suppression, écrivez à
            patheo@patheo.fr. La version finale précisera les droits d&apos;accès,
            de rectification et d&apos;opposition, ainsi que le responsable de
            traitement.
          </p>
        </div>
        <div>
          <h2 className="font-serif text-2xl text-indigo">Cookies</h2>
          <p className="mt-3">
            Ce prototype n&apos;utilise pas de cookie publicitaire ni d&apos;outil
            de mesure d&apos;audience. La version finale prévoira un bandeau de
            consentement conforme.
          </p>
        </div>
      </div>
    </section>
  );
}
