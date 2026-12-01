"use client";

import clsx from "clsx";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const navigation = [
  { href: "/collections", label: "Collections" },
  { href: "/sur-mesure", label: "Sur-mesure" },
  { href: "/maison", label: "La Maison" },
  { href: "/ateliers", label: "Ateliers" },
  { href: "/journal", label: "Journal" },
  { href: "/maison/presse", label: "Presse" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [panier, setPanier] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const update = () => {
      try {
        const raw = window.localStorage.getItem("patheo-panier");
        const items = raw ? (JSON.parse(raw) as Array<{ quantite?: number }>) : [];
        setPanier(
          items.reduce((total, item) => total + (item.quantite ?? 1), 0),
        );
      } catch {
        setPanier(0);
      }
    };
    update();
    window.addEventListener("patheo:panier", update);
    window.addEventListener("storage", update);
    return () => {
      window.removeEventListener("patheo:panier", update);
      window.removeEventListener("storage", update);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const transparent = pathname === "/" && !scrolled && !open;

  return (
    <>
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-ivoire focus:px-4 focus:py-2 focus:text-indigo"
      >
        Aller au contenu
      </a>

      <header
        className={clsx(
          "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
          transparent
            ? "bg-transparent text-ivoire"
            : "border-b border-indigo/10 bg-ivoire/95 text-indigo backdrop-blur",
        )}
      >
        <div className="container-page flex h-20 items-center justify-between gap-6 md:h-24">
          <Link
            href="/"
            className="group flex items-center gap-3"
            aria-label="Maison Pathé'O, accueil"
          >
            <span className="relative flex h-9 w-9 items-center justify-center rounded-full border border-current">
              <span className="absolute h-px w-5 rotate-[-24deg] bg-current" />
              <span className="absolute h-1 w-1 rounded-full bg-current" />
            </span>
            <span className="leading-none">
              <span className="block font-serif text-xl tracking-tight md:text-2xl">
                PATHÉ&apos;O
              </span>
              <span className="label mt-1 block text-[0.55rem] opacity-70">
                Maison de couture
              </span>
            </span>
          </Link>

          <nav
            aria-label="Navigation principale"
            className="hidden items-center gap-7 lg:flex"
          >
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={clsx(
                  "lien-souligne text-[0.72rem] font-semibold uppercase tracking-[0.16em]",
                  pathname.startsWith(item.href) && "text-or",
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-5">
            <Link
              href="/recherche"
              className="hidden text-[0.72rem] font-semibold uppercase tracking-[0.16em] hover:text-or sm:block"
            >
              Recherche
            </Link>
            <Link
              href="/panier"
              className="relative text-[0.72rem] font-semibold uppercase tracking-[0.16em] hover:text-or"
            >
              Panier
              {panier > 0 && (
                <span className="absolute -right-4 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-or px-1 text-[0.6rem] text-encre">
                  {panier}
                </span>
              )}
            </Link>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            >
              <span
                className={clsx(
                  "h-px w-6 bg-current transition-transform duration-300",
                  open && "translate-y-[3.5px] rotate-45",
                )}
              />
              <span
                className={clsx(
                  "h-px w-6 bg-current transition-transform duration-300",
                  open && "-translate-y-[3.5px] -rotate-45",
                )}
              />
            </button>
          </div>
        </div>
      </header>

      <div
        id="menu-mobile"
        className={clsx(
          "fixed inset-0 z-40 flex flex-col bg-indigo px-6 pb-8 pt-28 text-ivoire transition-opacity duration-300 lg:hidden",
          open
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0",
        )}
        aria-hidden={!open}
      >
        <nav aria-label="Navigation mobile" className="flex flex-col">
          {navigation.map((item, index) => (
            <Link
              key={item.href}
              href={item.href}
              className="border-b border-ivoire/15 py-4 font-serif text-3xl"
              style={{ transitionDelay: `${index * 30}ms` }}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="border-b border-ivoire/15 py-4 font-serif text-3xl"
          >
            Contact
          </Link>
        </nav>

        <div className="mt-auto pt-10">
          <p className="label text-ivoire/60">Nous contacter</p>
          <a
            href="mailto:patheo@patheo.fr"
            className="mt-3 block text-lg text-ivoire"
          >
            patheo@patheo.fr
          </a>
          <a
            href="tel:+22556767501"
            className="mt-1 block text-lg text-ivoire"
          >
            +225 56 76 75 01
          </a>
        </div>
      </div>
    </>
  );
}
