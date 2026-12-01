import Link from "next/link";
import clsx from "clsx";

export function SectionTitre({
  label,
  titre,
  href,
  lien,
  clair = false,
  className,
}: {
  label: string;
  titre: string;
  href?: string;
  lien?: string;
  clair?: boolean;
  className?: string;
}) {
  return (
    <div
      className={clsx(
        "flex flex-wrap items-end justify-between gap-5",
        className,
      )}
    >
      <div>
        <p className={clsx("label", clair ? "text-or" : "text-or")}>{label}</p>
        <h2
          className={clsx(
            "titre-section mt-3 max-w-3xl",
            clair ? "text-ivoire" : "text-indigo",
          )}
        >
          {titre}
        </h2>
      </div>
      {href && lien && (
        <Link
          href={href}
          className={clsx(
            "lien-souligne label pb-1",
            clair ? "text-ivoire/80" : "text-indigo/80",
          )}
        >
          {lien}
        </Link>
      )}
    </div>
  );
}
