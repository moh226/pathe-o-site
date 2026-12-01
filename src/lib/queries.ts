import { prisma } from "@/lib/db";

export const getSlides = () =>
  prisma.slide.findMany({ orderBy: { ordre: "asc" } });

export const getModeleVedettes = (limite = 8) =>
  prisma.modele.findMany({
    where: { vedette: true },
    orderBy: { createdAt: "asc" },
    take: limite,
    include: { medias: { orderBy: { ordre: "asc" } } },
  });

export const getModeles = (categorie?: string) =>
  prisma.modele.findMany({
    where: categorie ? { categorie } : undefined,
    orderBy: [{ categorie: "asc" }, { nom: "asc" }],
    include: { medias: { orderBy: { ordre: "asc" } } },
  });

export const getModele = (slug: string) =>
  prisma.modele.findUnique({
    where: { slug },
    include: { medias: { orderBy: { ordre: "asc" } } },
  });

export const getModelesSimilaires = (
  categorie: string,
  slug: string,
  limite = 4,
) =>
  prisma.modele.findMany({
    where: { categorie, slug: { not: slug } },
    take: limite,
    orderBy: { createdAt: "asc" },
  });

export const getAteliers = () =>
  prisma.atelier.findMany({ orderBy: { ordre: "asc" } });

export const getAtelier = (slug: string) =>
  prisma.atelier.findUnique({ where: { slug } });

export const getChapitres = () =>
  prisma.chapitre.findMany({ orderBy: { ordre: "asc" } });

export const getJournal = () =>
  prisma.journal.findMany({ orderBy: { date: "desc" } });

export const getArticle = (slug: string) =>
  prisma.journal.findUnique({ where: { slug } });

export const getPresse = () =>
  prisma.presse.findMany({ orderBy: { rubrique: "asc" } });

export const getPersonnalites = () =>
  prisma.personnalite.findMany({ orderBy: { ordre: "asc" } });

export const rechercher = (q: string) =>
  prisma.modele.findMany({
    where: {
      OR: [
        { nom: { contains: q } },
        { matiere: { contains: q } },
        { type: { contains: q } },
        { description: { contains: q } },
      ],
    },
    take: 24,
    orderBy: { nom: "asc" },
  });

export const getCompteurs = async () => {
  const [modeles, ateliers, pays, presse] = await Promise.all([
    prisma.modele.count(),
    prisma.atelier.count(),
    prisma.atelier.findMany({ select: { pays: true }, distinct: ["pays"] }),
    prisma.presse.count(),
  ]);
  return { modeles, ateliers, pays: pays.length, presse };
};
