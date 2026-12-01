import { PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { NextResponse } from "next/server";
import { z } from "zod";
import {
  silo,
  siloBuckets,
  siloConfigured,
  siloPublicUrl,
} from "@/lib/silo";

const uploadSchema = z.object({
  cle: z.string().min(1).max(300),
  type: z.string().min(1).max(120),
});

/**
 * Génère une URL présignée pour envoyer un fichier vers Silo.
 *
 * Protection minimale : en-tête x-admin-token, à remplacer par une vraie
 * authentification quand l'espace d'administration sera construit.
 */
export async function POST(request: Request) {
  if (!siloConfigured) {
    return NextResponse.json(
      {
        error:
          "Silo n'est pas configuré. Renseignez SILO_ENDPOINT et les clés dans .env.",
      },
      { status: 503 },
    );
  }

  const token = request.headers.get("x-admin-token");
  if (!process.env.ADMIN_TOKEN || token !== process.env.ADMIN_TOKEN) {
    return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  }

  try {
    const { cle, type } = uploadSchema.parse(await request.json());

    const commande = new PutObjectCommand({
      Bucket: siloBuckets.public,
      Key: cle,
      ContentType: type,
    });

    const url = await getSignedUrl(silo, commande, { expiresIn: 300 });

    return NextResponse.json({
      url,
      cle,
      publicUrl: siloPublicUrl(cle),
      expiration: 300,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Clé ou type de fichier invalide." },
        { status: 400 },
      );
    }
    console.error(error);
    return NextResponse.json(
      { error: "Impossible de préparer l'envoi vers Silo." },
      { status: 500 },
    );
  }
}
