import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";

const ligneSchema = z.object({
  slug: z.string().min(1),
  taille: z.string().max(40).optional(),
  quantite: z.number().int().min(1).max(10),
});

const commandeSchema = z.object({
  nom: z.string().min(2).max(120),
  email: z.string().email(),
  telephone: z.string().max(40).optional(),
  pays: z.string().max(80).optional(),
  lignes: z.array(ligneSchema).min(1),
});

export async function POST(request: Request) {
  try {
    const data = commandeSchema.parse(await request.json());

    const modeles = await prisma.modele.findMany({
      where: { slug: { in: data.lignes.map((ligne) => ligne.slug) } },
    });
    const parSlug = new Map(modeles.map((modele) => [modele.slug, modele]));

    const lignes = data.lignes.map((ligne) => {
      const modele = parSlug.get(ligne.slug);
      if (!modele || modele.prix === null) {
        throw new Error(`Pièce indisponible : ${ligne.slug}`);
      }
      return {
        modeleId: modele.id,
        nom: modele.nom,
        prix: modele.prix,
        taille: ligne.taille,
        quantite: ligne.quantite,
      };
    });

    const total = lignes.reduce(
      (somme, ligne) => somme + ligne.prix * ligne.quantite,
      0,
    );

    const reference = `P-${new Date().getFullYear()}-${Math.random()
      .toString(36)
      .slice(2, 6)
      .toUpperCase()}`;

    const commande = await prisma.commande.create({
      data: {
        reference,
        nom: data.nom,
        email: data.email,
        telephone: data.telephone,
        pays: data.pays,
        total,
        lignes: { create: lignes },
      },
    });

    return NextResponse.json({
      reference: commande.reference,
      total: commande.total,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Les informations de commande sont incomplètes." },
        { status: 400 },
      );
    }
    console.error(error);
    return NextResponse.json(
      { error: "La commande n'a pas pu être enregistrée." },
      { status: 500 },
    );
  }
}
