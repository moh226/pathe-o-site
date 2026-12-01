"use client";

import { useState } from "react";

export function PasseportVerification() {
  const [code, setCode] = useState("");
  const [resultat, setResultat] = useState<"ok" | "ko" | null>(null);

  const verifier = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setResultat(code.trim().toUpperCase() === "1971-001" ? "ok" : "ko");
  };

  return (
    <div className="border border-or/30 bg-[#17251f] p-6 text-ivoire md:p-8">
      <p className="label text-or">Vérifier un Passeport</p>
      <p className="mt-3 text-sm leading-relaxed text-ivoire/60">
        Saisissez le numéro d&apos;une pièce pour retrouver son atelier, sa
        matière et sa date. Essai : <strong className="text-ivoire">1971-001</strong>.
      </p>
      <form onSubmit={verifier} className="mt-5 flex flex-col gap-3 sm:flex-row">
        <label htmlFor="passeport-code" className="sr-only">
          Numéro de Passeport
        </label>
        <input
          id="passeport-code"
          value={code}
          onChange={(event) => setCode(event.target.value)}
          placeholder="1971-001"
          className="min-h-12 flex-1 border border-ivoire/25 bg-transparent px-4 text-sm text-ivoire placeholder:text-ivoire/30 focus:border-or focus:outline-none"
        />
        <button type="submit" className="btn btn-or">
          Vérifier
        </button>
      </form>

      {resultat === "ok" && (
        <div className="mt-5 border-t border-or/25 pt-5 text-sm" role="status">
          <p className="text-or">Passeport authentifié.</p>
          <p className="mt-2 text-ivoire/70">
            Robe pagne tissé, atelier d&apos;Abidjan, 2026. Pièce de
            démonstration du prototype.
          </p>
        </div>
      )}
      {resultat === "ko" && (
        <p className="mt-5 border-t border-or/25 pt-5 text-sm text-[#f0b4a4]" role="alert">
          Aucun Passeport ne correspond à ce numéro. Vérifiez le code ou
          contactez la Maison.
        </p>
      )}
    </div>
  );
}
