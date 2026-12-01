/**
 * Données de démonstration du prototype Pathé'O.
 *
 * Les noms des modèles et les photos proviennent du site public actuel.
 * Les prix sont indicatifs : ils servent uniquement à montrer le parcours
 * d'achat et doivent être validés avec la Maison avant toute mise en ligne.
 *
 * Usage : npm run db:reset
 */

import { PrismaClient } from "@prisma/client";
import { readFileSync } from "node:fs";
import path from "node:path";

const prisma = new PrismaClient();

type ModeleSeed = {
  slug: string;
  nom: string;
  categorie: string;
  type: string;
  matiere: string;
  image: string;
  vedette: boolean;
};

type SlideSeed = {
  image: string;
  titre: string;
  sousTitre: string;
  ordre: number;
};

type PersonnaliteSeed = {
  nom: string;
  contexte: string;
  image: string;
  credit: string;
  ordre: number;
};

type SeedFile = {
  modeles: ModeleSeed[];
  slides: SlideSeed[];
  personnalites: PersonnaliteSeed[];
};

const seedFile: SeedFile = JSON.parse(
  readFileSync(path.join(process.cwd(), "prisma", "seed-data.json"), "utf8"),
);

const prixBase: Record<string, number> = {
  Robe: 145_000,
  Ensemble: 185_000,
  Chemise: 75_000,
  Polo: 65_000,
  Boubou: 165_000,
  Bermuda: 70_000,
  Pièce: 95_000,
};

const descriptions: Record<string, string> = {
  Robe: "Une silhouette fluide, coupée dans un tissu qui accompagne le mouvement. La pièce est assemblée et finie à la main dans l'atelier.",
  Ensemble:
    "Un ensemble pensé comme une écriture : des lignes simples, un tissu noble, des finitions qui se voient à peine et se sentent au porter.",
  Chemise:
    "Une chemise de tous les jours, mais taillée comme une pièce de cérémonie. Col net, tombé précis, geste de la main.",
  Polo: "Le polo de la Maison, entre décontraction et tenue. Une maille ou un tissu léger, une coupe qui structure sans contraindre.",
  Boubou:
    "Une pièce ample, faite pour habiter le corps et le mouvement. Le tissu choisit la lumière, la coupe laisse la place au geste.",
  Bermuda:
    "Une coupe courte et nette, pensée pour les journées chaudes. La matière reste légère, la finition reste celle de l'atelier.",
  Pièce:
    "Une pièce de la Maison Pathé'O, travaillée dans l'atelier. Chaque exemplaire est ajusté et fini à la main.",
};

const prixPour = (modele: ModeleSeed) => {
  const id = Number(modele.slug.match(/-(\d+)$/)?.[1] ?? 0);
  const base = prixBase[modele.type] ?? 95_000;
  return base + (id % 5) * 5_000;
};

const ateliers = [
  ["abidjan", "Abidjan", "Côte d'Ivoire", true],
  ["ouagadougou", "Ouagadougou", "Burkina Faso", false],
  ["dakar", "Dakar", "Sénégal", false],
  ["douala", "Douala", "Cameroun", false],
  ["lome", "Lomé", "Togo", false],
  ["bamako", "Bamako", "Mali", false],
  ["libreville", "Libreville", "Gabon", false],
  ["kinshasa", "Kinshasa", "R.D. Congo", false],
  ["brazzaville", "Brazzaville", "Congo", false],
  ["luanda", "Luanda", "Angola", false],
  ["pointe-a-pitre", "Pointe-à-Pitre", "Guadeloupe", false],
] as const;

const chapitres = [
  {
    annee: 1971,
    titre: "Les premiers fils",
    texte:
      "La Maison ouvre son atelier à Abidjan. Un tailleur, une table de coupe, quelques mètres de tissu. Le geste est déjà là : prendre la mesure, écouter, ajuster.",
  },
  {
    annee: 1980,
    titre: "Le geste se transmet",
    texte:
      "Les premières années installent une méthode. Les apprentis apprennent à couper, à bâtir, à reprendre. La Maison grandit sans perdre la main.",
  },
  {
    annee: 1990,
    titre: "Une élégance qui traverse les frontières",
    texte:
      "Les pièces quittent Abidjan pour Ouagadougou, Dakar, Douala, Kinshasa. La coupe Pathé'O devient une signature que l'on reconnaît sans lire l'étiquette.",
  },
  {
    annee: 2000,
    titre: "La Maison et ses ateliers",
    texte:
      "Le réseau d'ateliers s'étend. Chaque ville garde la même exigence : une pièce doit tomber juste, quel que soit le pays.",
  },
  {
    annee: 2010,
    titre: "Le pagne tissé, matière de création",
    texte:
      "Le Faso Dan Fani, le Mougouba, le lin tissé entrent dans les collections. Le tissu n'est plus un décor : il devient la structure de la pièce.",
  },
  {
    annee: 2021,
    titre: "Cinquante ans",
    texte:
      "Abidjan et Ouagadougou célèbrent les 50 ans de la Maison. Trois cents mannequins, des invités venus de onze pays, un demi-siècle de gestes.",
  },
  {
    annee: 2024,
    titre: "Transmettre, encore",
    texte:
      "La Maison forme, documente ses archives, prépare la suite. Le fil ne s'arrête pas à une collection : il relie les générations.",
  },
  {
    annee: 2026,
    titre: "Le Fil continue",
    texte:
      "Le site devient la mémoire vivante de la Maison. Chaque pièce, chaque atelier, chaque témoignage vient s'inscrire dans une même ligne.",
  },
];

const journal = [
  {
    slug: "le-fil-une-memoire-en-mouvement",
    titre: "Le Fil, une mémoire en mouvement",
    extrait:
      "Pourquoi une maison de couture a besoin d'un récit, et pas seulement d'un catalogue.",
    categorie: "Maison",
    image: "/images/slides/slide-01.webp",
    contenu:
      "Une maison de couture ne se raconte pas en une page. Elle se raconte en fils : celui du tisserand, celui du tailleur, celui qui relie une commande de 1971 à une pièce portée aujourd'hui.\n\nLe Fil est notre manière de tenir ce récit. Une chronologie, des ateliers, des mains, des tissus. Pas une frise décorative : un principe de navigation. Chaque page est un maillon, chaque pièce un point de passage.\n\nCe prototype propose une première écriture de ce fil. Il reste à l'enrichir avec les archives de la Maison, ses photos, ses témoignages, ses voix.",
  },
  {
    slug: "dans-l-atelier-le-geste-du-tailleur",
    titre: "Dans l'atelier : le geste du tailleur",
    extrait:
      "Prendre la mesure, couper, bâtir, reprendre. Quatre gestes qui font une pièce.",
    categorie: "Atelier",
    image: "/images/slides/slide-02.webp",
    contenu:
      "Tout commence par une mesure. Pas seulement celle du corps : celle de la manière dont la personne se tient, marche, s'assoit.\n\nVient ensuite la coupe. Le tissu est posé, orienté, respecté. Un pagne tissé ne se coupe pas comme un voile de coton. Le tailleur sait ce que la matière peut accepter.\n\nPuis le montage, les essayages, les reprises. Une pièce n'est jamais finie du premier coup. C'est cette patience qui distingue le sur-mesure d'un vêtement standard.",
  },
  {
    slug: "cinquante-ans-et-un-fil-qui-continue",
    titre: "Cinquante ans, et un fil qui continue",
    extrait:
      "Retour sur un anniversaire qui a rassemblé Abidjan, Ouagadougou et onze pays.",
    categorie: "Événement",
    image: "/images/slides/slide-03.webp",
    contenu:
      "En 2021, la Maison a célébré ses cinquante ans. Trois cents mannequins, des invités venus de onze pays, des pièces d'archives et des créations nouvelles.\n\nAu-delà du défilé, l'anniversaire a révélé une évidence : la Maison est attendue. Son histoire est connue, ses pièces sont reconnues, mais son récit digital restait à écrire.\n\nCe prototype est une première réponse. Il ne remplace pas les archives : il leur donne une porte d'entrée.",
  },
];

const presse = [
  {
    titre: "Afrik Fashion Show 15 : Pathé'O honoré",
    media: "news.abidjan.net",
    url: "https://news.abidjan.net/articles/700004/afrik-fashion-show-15-patheo-honore",
    rubrique: "50 ans",
    extrait:
      "La 15e édition de l'Afrik Fashion Show a rendu hommage au couturier ivoirien.",
  },
  {
    titre: "Pathé'O honoré à la 15e édition d'Afrik Fashion Show",
    media: "ivoireculture.ci",
    url: "https://ivoireculture.ci/patheo-honore-a-la-15eme-edition-dafrik-fashion-show/",
    rubrique: "50 ans",
    extrait: "Un hommage à un demi-siècle de création africaine.",
  },
  {
    titre: "Afrik Fashion Show 15 : bel hommage à Pathé'O",
    media: "afrikfashion.ci",
    url: "https://afrikfashion.ci/afrik-fashion-show-15-bel-hommage-a-patheo/",
    rubrique: "50 ans",
    extrait: "Le défilé a réuni créateurs, mannequins et invités de la Maison.",
  },
  {
    titre: "FESPACO 2021 : retour sur le défilé du cinquantenaire de Pathé'O",
    media: "burkina24.com",
    url: "https://www.burkina24.com/2021/10/25/fespaco-2021-retour-sur-le-defile-du-cinquantenaire-de-patheo/",
    rubrique: "Burkina Faso",
    extrait:
      "Ouagadougou a accueilli le défilé des cinquante ans de la Maison.",
  },
  {
    titre: "Pathé'O : habiller les chefs d'État n'est pas un objectif",
    media: "sidwaya.info",
    url: "https://www.sidwaya.info/blog/2021/10/26/pathe-ouedraogo-dit-patheo-styliste-burkinabe-habiller-les-chefs-detat-nest-pas-un-objectif/",
    rubrique: "Portrait",
    extrait:
      "Le styliste burkinabè revient sur son parcours et sur ce qui guide son geste.",
  },
  {
    titre: "50 ans de carrière de Pathé'O : un jubilé d'or célébré à travers un défilé",
    media: "infosculturedufaso.net",
    url: "https://infosculturedufaso.net/50-ans-de-carriere-de-patheo-un-jubile-dor-celebre-a-travers-un-defile/",
    rubrique: "50 ans",
    extrait: "Un jubilé d'or raconté par les silhouettes et les archives.",
  },
  {
    titre: "FESPACO : Pathé'O succède à Sidiki Bakaba",
    media: "topvisages.net",
    url: "https://topvisages.net/fespaco-patheo-succede-a-sidiki-bakaba/",
    rubrique: "Burkina Faso",
    extrait: "La Maison prend une nouvelle place dans le paysage culturel.",
  },
  {
    titre: "FESPACO 2021 : Pathé'O va épater Ouagadougou",
    media: "7culture.ci",
    url: "https://7culture.ci/fespaco-2021-patheo-va-epater-ouagadougou/",
    rubrique: "Burkina Faso",
    extrait: "Les préparatifs du défilé du cinquantenaire.",
  },
  {
    titre: "Impressionnante célébration des 50 ans",
    media: "abidjanplanet.ci",
    url: "http://abidjanplanet.ci/impressionnante-celebration-des-50-ans/",
    rubrique: "Abidjan",
    extrait: "Retour en images sur la célébration ivoirienne.",
  },
  {
    titre: "Pathé'O, 50 ans : ouverture des festivités",
    media: "afrikfashion.ci",
    url: "https://afrikfashion.ci/patheo-50-ans-ouverture-des-festivites/",
    rubrique: "50 ans",
    extrait: "Le coup d'envoi d'une année de célébrations.",
  },
  {
    titre: "Le couturier qui avait séduit Mandela élevé officier de l'ordre national",
    media: "agencedepressepanafricaine.com",
    url: "https://agencedepressepanafricaine.com/cote-divoire-50-ans-de-mode-patheo-le-couturier-qui-avait-seduit-mandela-eleve-officier-de-lordre-national/",
    rubrique: "Distinction",
    extrait:
      "La Côte d'Ivoire distingue un couturier dont le rayonnement dépasse les frontières.",
  },
  {
    titre: "Célébration de ses 50 ans de mode : Pathé'O fait officier de l'ordre national",
    media: "linfodrome.com",
    url: "https://www.linfodrome.com/people/67556-celebration-de-ses-50-ans-de-mode-pathe-o-fait-officier-de-l-ordre-national-de-cote-d-ivoire",
    rubrique: "Distinction",
    extrait: "Une reconnaissance officielle pour cinquante ans de création.",
  },
];

const main = async () => {
  console.log("Nettoyage des tables...");

  await prisma.ligneCommande.deleteMany();
  await prisma.commande.deleteMany();
  await prisma.favori.deleteMany();
  await prisma.media.deleteMany();
  await prisma.modele.deleteMany();
  await prisma.journal.deleteMany();
  await prisma.presse.deleteMany();
  await prisma.personnalite.deleteMany();
  await prisma.slide.deleteMany();
  await prisma.chapitre.deleteMany();
  await prisma.atelier.deleteMany();
  await prisma.message.deleteMany();

  console.log(`Insertion de ${seedFile.modeles.length} modèles...`);

  for (const modele of seedFile.modeles) {
    await prisma.modele.create({
      data: {
        slug: modele.slug,
        nom: modele.nom,
        categorie: modele.categorie,
        type: modele.type,
        matiere: modele.matiere,
        image: modele.image,
        vedette: modele.vedette,
        prix: prixPour(modele),
        description: descriptions[modele.type] ?? descriptions.Pièce,
        histoire:
          "Chaque pièce porte le fil de la Maison, de l'atelier d'Abidjan aux mains qui la portent.",
        medias: {
          create: [
            {
              url: modele.image,
              alt: modele.nom,
              ordre: 0,
            },
          ],
        },
      },
    });
  }

  console.log("Insertion des slides...");
  for (const slide of seedFile.slides) {
    await prisma.slide.create({ data: slide });
  }

  console.log("Insertion des personnalités...");
  for (const personnalite of seedFile.personnalites) {
    await prisma.personnalite.create({ data: personnalite });
  }

  console.log("Insertion des ateliers...");
  for (const [index, atelier] of ateliers.entries()) {
    const [slug, ville, pays, siege] = atelier;
    await prisma.atelier.create({
      data: {
        slug,
        ville,
        pays,
        adresse: siege
          ? "Siège de la Maison, Abidjan"
          : "Adresse communiquée sur rendez-vous",
        telephone: "+225 56 76 75 01",
        email: "patheo@patheo.fr",
        horaires: "Du lundi au samedi, 9h - 19h",
        image: `/images/slides/slide-${String((index % 4) + 1).padStart(2, "0")}.webp`,
        ordre: index,
      },
    });
  }

  console.log("Insertion de la chronologie...");
  for (const [index, chapitre] of chapitres.entries()) {
    await prisma.chapitre.create({
      data: {
        ...chapitre,
        image: `/images/slides/slide-${String((index % 4) + 1).padStart(2, "0")}.webp`,
        ordre: index,
      },
    });
  }

  console.log("Insertion du journal...");
  for (const article of journal) {
    await prisma.journal.create({
      data: {
        ...article,
        date: new Date("2026-01-15T09:00:00.000Z"),
      },
    });
  }

  console.log("Insertion de la presse...");
  for (const article of presse) {
    await prisma.presse.create({ data: article });
  }

  console.log("\nBase prête.");
  console.log("Lancez : npm run dev");
  console.log("Puis ouvrez http://localhost:3000");
};

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
