"use client";

import { useState } from "react";

export function ContactForm() {
  const [etat, setEtat] = useState<"repos" | "envoi" | "merci">("repos");
  const [erreur, setErreur] = useState("");
  const [form, setForm] = useState({
    nom: "",
    email: "",
    telephone: "",
    sujet: "Question générale",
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
        body: JSON.stringify(form),
      });

      if (!response.ok) throw new Error("Envoi impossible.");

      setEtat("merci");
      setForm({
        nom: "",
        email: "",
        telephone: "",
        sujet: "Question générale",
        message: "",
      });
    } catch {
      setErreur(
        "Le message n'a pas pu être envoyé. Écrivez-nous à patheo@patheo.fr.",
      );
      setEtat("repos");
    }
  };

  if (etat === "merci") {
    return (
      <div className="border border-vert/30 bg-vert/5 p-8 md:p-10">
        <p className="label text-vert">Message reçu</p>
        <h2 className="mt-4 font-serif text-3xl text-indigo">
          Merci. Nous vous répondons.
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-encre/65">
          Votre message a été enregistré. Dans la version finale, il serait
          envoyé à l&apos;atelier concerné et suivi dans un tableau de bord.
        </p>
        <button
          type="button"
          onClick={() => setEtat("repos")}
          className="btn btn-outline mt-6"
        >
          Écrire un autre message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={envoyer}>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-nom" className="label text-encre/50">
            Nom complet
          </label>
          <input
            id="contact-nom"
            required
            value={form.nom}
            onChange={(event) => setForm({ ...form, nom: event.target.value })}
            className="champ"
          />
        </div>
        <div>
          <label htmlFor="contact-email" className="label text-encre/50">
            E-mail
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={form.email}
            onChange={(event) => setForm({ ...form, email: event.target.value })}
            className="champ"
          />
        </div>
        <div>
          <label htmlFor="contact-tel" className="label text-encre/50">
            Téléphone / WhatsApp
          </label>
          <input
            id="contact-tel"
            value={form.telephone}
            onChange={(event) =>
              setForm({ ...form, telephone: event.target.value })
            }
            className="champ"
          />
        </div>
        <div>
          <label htmlFor="contact-sujet" className="label text-encre/50">
            Sujet
          </label>
          <select
            id="contact-sujet"
            value={form.sujet}
            onChange={(event) => setForm({ ...form, sujet: event.target.value })}
            className="champ bg-transparent"
          >
            {[
              "Question générale",
              "Sur-mesure",
              "Commande",
              "Presse",
              "Partenariat",
              "Autre",
            ].map((sujet) => (
              <option key={sujet} value={sujet}>
                {sujet}
              </option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="contact-message" className="label text-encre/50">
            Message
          </label>
          <textarea
            id="contact-message"
            required
            rows={6}
            value={form.message}
            onChange={(event) =>
              setForm({ ...form, message: event.target.value })
            }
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
        {etat === "envoi" ? "Envoi..." : "Envoyer le message"}
      </button>
      <p className="mt-3 text-center text-xs text-encre/45">
        Prototype : le message est enregistré en base, sans e-mail réel.
      </p>
    </form>
  );
}
