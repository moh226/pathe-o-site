import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Panier",
  description:
    "Votre panier Maison Pathé'O et la commande de démonstration du prototype.",
};

export default function PanierLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
