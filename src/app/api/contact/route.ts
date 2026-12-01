import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";

const contactSchema = z.object({
  nom: z.string().min(2).max(120),
  email: z.string().email(),
  telephone: z.string().max(40).optional(),
  sujet: z.string().max(160).optional(),
  message: z.string().min(5).max(4000),
});

export async function POST(request: Request) {
  try {
    const data = contactSchema.parse(await request.json());

    await prisma.message.create({ data });

    return NextResponse.json({ ok: true });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Merci de vérifier les champs du formulaire." },
        { status: 400 },
      );
    }
    console.error(error);
    return NextResponse.json(
      { error: "Le message n'a pas pu être enregistré." },
      { status: 500 },
    );
  }
}
