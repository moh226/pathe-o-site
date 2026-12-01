"use client";

import { useState } from "react";

const types = ["Robe", "Ensemble", "Chemise", "Boubou", "Polo", "Autre"];
const matieres = [
  "Pagne tissé",
  "Lin tissé",
  "Voile de coton",
  "Mougouba",
  "À conseiller par l'atelier",
];

export function AtelierForm({ villes }: { villes: string[] }) {
  const [etat, setEtat] = useState<"repos" | "envoi" | "merci">("repos");
  const [erreur, setErreur] = useState("");
  const [form, setForm] = useState({
    nom: "",
    email: "",
    telephone: "",
    ville: villes[0] ?? "Abidjan",
    type: types[0],
    matiere: matieres[0],
    date: "",
    message: "",
  });

  const envoyer = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErreur("");
    setEtat("envoi");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nom: form.nom,
          email: form.email,
          telephone: form.telephone,
          sujet: "Demande sur-mesure",
          message: [
            `Type de pièce : ${form.type}`,
            `Matière : ${form.matiere}`,
            `Ville : ${form.ville}`,
            `Date souhaitée : ${form.date || "à définir"}`,
            "",
            form.message,
          ].join("\n"),
        }),
      });

      if (!response.ok) throw new Error("Envoi impossible.");

      setEtat("merci");
    } catch {
      setErreur(
        "La demande n'a pas pu être envoyée. Vous pouvez nous écrire à patheo@patheo.fr.",
      );
      setEtat("repos");
    }
  };

  if (etat === "merci") {
    return (
      <div className="bg-vert p-8 text-ivoire md:p-10">
        <p className="label text-or">Demande reçue</p>
        <h2 className="mt-4 font-serif text-3xl leading-tight">
          Merci. L&apos;atelier vous répond.
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-ivoire/70">
          Votre demande de rendez-vous a été enregistrée. Dans la version
          finale, elle déclencherait une notification à l&apos;atelier choisi et
          un e-mail de confirmation.
        </p>
        <button
          type="button"
          onClick={() => setEtat("repos")}
          className="btn btn-clair mt-6"
        >
          Envoyer une autre demande
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={envoyer} className="bg-ivoire p-6 md:p-10">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="sm-type" className="label text-encre/50">
            Type de pièce
          </label>
          <select
            id="sm-type"
            value={form.type}
            onChange={(event) => setForm({ ...form, type: event.target.value })}
            className="champ bg-transparent"
          >
            {types.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="sm-matiere" className="label text-encre/50">
            Matière
          </label>
          <select
            id="sm-matiere"
            value={form.matiere}
            onChange={(event) =>
              setForm({ ...form, matiere: event.target.value })
            }
            className="champ bg-transparent"
          >
            {matieres.map((matiere) => (
              <option key={matiere} value={matiere}>
                {matiere}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="sm-ville" className="label text-encre/50">
            Atelier
          </label>
          <select
            id="sm-ville"
            value={form.ville}
            onChange={(event) =>
              setForm({ ...form, ville: event.target.value })
            }
            className="champ bg-transparent"
          >
            {villes.map((ville) => (
              <option key={ville} value={ville}>
                {ville}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="sm-date" className="label text-encre/50">
            Date souhaitée
          </label>
          <input
            id="sm-date"
            type="date"
            value={form.date}
            onChange={(event) => setForm({ ...form, date: event.target.value })}
            className="champ"
          />
        </div>
        <div>
          <label htmlFor="sm-nom" className="label text-encre/50">
            Nom complet
          </label>
          <input
            id="sm-nom"
            required
            value={form.nom}
            onChange={(event) => setForm({ ...form, nom: event.target.value })}
            className="champ"
          />
        </div>
        <div>
          <label htmlFor="sm-email" className="label text-encre/50">
            E-mail
          </label>
          <input
            id="sm-email"
            type="email"
            required
            value={form.email}
            onChange={(event) => setForm({ ...form, email: event.target.value })}
            className="champ"
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="sm-tel" className="label text-encre/50">
            Téléphone / WhatsApp
          </label>
          <input
            id="sm-tel"
            value={form.telephone}
            onChange={(event) =>
              setForm({ ...form, telephone: event.target.value })
            }
            className="champ"
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="sm-message" className="label text-encre/50">
            Votre projet
          </label>
          <textarea
            id="sm-message"
            rows={4}
            value={form.message}
            onChange={(event) =>
              setForm({ ...form, message: event.target.value })
            }
            placeholder="Une occasion, une silhouette, des mesures déjà prises..."
            className="champ resize-none"
          />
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
        className="btn btn-primary mt-6 w-full disabled:opacity-50"
      >
        {etat === "envoi" ? "Envoi..." : "Demander un rendez-vous"}
      </button>
      <p className="mt-3 text-center text-xs leading-relaxed text-encre/45">
        Prototype : la demande est enregistrée en base, sans e-mail réel.
      </p>
    </form>
  );
}
