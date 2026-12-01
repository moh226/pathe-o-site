"use client";

import { useState } from "react";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [etat, setEtat] = useState<"repos" | "envoi" | "merci">("repos");

  const envoyer = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.includes("@")) return;
    setEtat("envoi");

    try {
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nom: "Newsletter",
          email,
          sujet: "Inscription newsletter",
          message: "Inscription depuis le pied de page.",
        }),
      });
    } catch {
      // Le prototype reste utilisable même sans backend disponible.
    }

    setEtat("merci");
    setEmail("");
  };

  if (etat === "merci") {
    return (
      <p className="mt-4 text-sm text-ivoire/80">
        Merci. Vous êtes inscrit à la lettre de la Maison.
      </p>
    );
  }

  return (
    <form onSubmit={envoyer} className="mt-5 flex max-w-md gap-3">
      <label htmlFor="newsletter-email" className="sr-only">
        Adresse e-mail
      </label>
      <input
        id="newsletter-email"
        type="email"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="Votre adresse e-mail"
        className="min-w-0 flex-1 border-b border-ivoire/30 bg-transparent py-3 text-sm text-ivoire placeholder:text-ivoire/40 focus:border-or focus:outline-none"
      />
      <button
        type="submit"
        disabled={etat === "envoi"}
        className="btn border border-ivoire/40 px-5 text-ivoire hover:bg-ivoire hover:text-indigo disabled:opacity-50"
      >
        {etat === "envoi" ? "..." : "S'inscrire"}
      </button>
    </form>
  );
}
