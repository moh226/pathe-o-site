"use client";

import { useState } from "react";

export function Accordion({
  titre,
  children,
  ouvert = false,
}: {
  titre: string;
  children: React.ReactNode;
  ouvert?: boolean;
}) {
  const [visible, setVisible] = useState(ouvert);

  return (
    <div className="border-b border-indigo/15">
      <button
        type="button"
        onClick={() => setVisible((value) => !value)}
        aria-expanded={visible}
        className="flex w-full items-center justify-between gap-4 py-5 text-left"
      >
        <span className="label text-indigo">{titre}</span>
        <span
          className="text-or transition-transform duration-300"
          style={{ transform: visible ? "rotate(45deg)" : "none" }}
          aria-hidden="true"
        >
          +
        </span>
      </button>
      {visible && (
        <div className="pb-6 text-sm leading-relaxed text-encre/65">
          {children}
        </div>
      )}
    </div>
  );
}
