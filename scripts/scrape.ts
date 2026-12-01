/**
 * Récupère les contenus publics du site actuel (patheo.fr/siteweb)
 * et prépare les données du prototype : modèles, slides, personnalités.
 *
 * Sortie :
 *   - prisma/seed-data.json
 *   - public/images/modeles/*.webp
 *   - public/images/slides/*.webp
 *   - public/images/personnalites/*.webp
 *
 * Usage : npm run scrape
 * Aucune dépendance payante, aucun CMS.
 */

import { load } from "cheerio";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const BASE = "https://patheo.fr";
const ROOT = process.cwd();
const IMAGES = path.join(ROOT, "public", "images");

type Categorie = "femme" | "homme" | "unisexe";

type ModeleSeed = {
  slug: string;
  nom: string;
  categorie: Categorie;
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

const slugify = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[’']/g, " ")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 70);

const fetchHtml = async (url: string) => {
  const response = await fetch(url, {
    headers: {
      "User-Agent":
        "Mozilla/5.0 (compatible; PatheoPrototype/1.0; +https://patheo.fr)",
    },
  });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status} pour ${url}`);
  }
  return response.text();
};

const downloadWebp = async (src: string, dest: string, width: number) => {
  const url = src.startsWith("http") ? src : `${BASE}${src}`;
  const response = await fetch(url, {
    headers: {
      "User-Agent":
        "Mozilla/5.0 (compatible; PatheoPrototype/1.0; +https://patheo.fr)",
    },
  });
  if (!response.ok) {
    throw new Error(`Image ${response.status} : ${url}`);
  }
  const buffer = Buffer.from(await response.arrayBuffer());
  await sharp(buffer)
    .rotate()
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 80 })
    .toFile(dest);
};

const inferCategorie = (nom: string): Categorie => {
  const n = nom.toLowerCase();
  const homme = /\bhomme\b/.test(n);
  const dame = /\bdame\b/.test(n);
  const robe = n.includes("robe");

  if (homme && dame) return "unisexe";
  if (robe && homme) return "unisexe";
  if (homme) return "homme";
  if (dame || robe || n.includes("jupe") || n.includes("froufrou")) {
    return "femme";
  }
  if (n.includes("polo") || n.includes("bermuda")) return "homme";
  return "unisexe";
};

const inferType = (nom: string) => {
  const n = nom.toLowerCase();
  if (n.includes("ensemble")) return "Ensemble";
  if (n.includes("robe")) return "Robe";
  if (n.includes("chemise")) return "Chemise";
  if (n.includes("polo")) return "Polo";
  if (n.includes("boubou")) return "Boubou";
  if (n.includes("bermuda")) return "Bermuda";
  return "Pièce";
};

const inferMatiere = (nom: string) => {
  const n = nom.toLowerCase();
  if (n.includes("pagne tiss")) return "Pagne tissé";
  if (n.includes("lin tiss")) return "Lin tissé";
  if (n.includes("voile")) return "Voile de coton";
  if (n.includes("jeans")) return "Denim";
  if (n.includes("mougouba")) return "Mougouba";
  return "Coton";
};

const main = async () => {
  await mkdir(path.join(ROOT, "prisma"), { recursive: true });
  await mkdir(path.join(IMAGES, "modeles"), { recursive: true });
  await mkdir(path.join(IMAGES, "slides"), { recursive: true });
  await mkdir(path.join(IMAGES, "personnalites"), { recursive: true });

  console.log("Lecture de la page d'accueil...");
  const html = await fetchHtml(`${BASE}/siteweb/`);
  const $ = load(html);

  // --- Modèles : on récupère les liens K2 qui contiennent une image ---
  const items = new Map<
    string,
    { id: string; nom: string; src: string; href: string }
  >();

  $('a[href*="component/k2/item/"]').each((_, element) => {
    const anchor = $(element);
    const image = anchor.find("img").first();
    if (!image.length) return;

    const href = anchor.attr("href") ?? "";
    const src = image.attr("src") ?? "";
    const nom = (image.attr("alt") ?? "").trim();
    const match = href.match(/\/item\/(\d+)-([^/?#]+)/);

    if (!match || !src || !nom) return;

    items.set(match[1], {
      id: match[1],
      nom: nom.replace(/\s+/g, " "),
      src,
      href,
    });
  });

  console.log(`${items.size} modèles trouvés.`);

  const modeles: ModeleSeed[] = [];
  let index = 0;

  for (const item of items.values()) {
    const base = slugify(item.nom) || `piece-${item.id}`;
    const slug = `${base}-${item.id}`;
    const file = path.join(IMAGES, "modeles", `${slug}.webp`);

    try {
      await downloadWebp(item.src, file, 1000);
      modeles.push({
        slug,
        nom: item.nom,
        categorie: inferCategorie(item.nom),
        type: inferType(item.nom),
        matiere: inferMatiere(item.nom),
        image: `/images/modeles/${slug}.webp`,
        vedette: index < 8,
      });
      index += 1;
    } catch (error) {
      console.warn(`Image ignorée pour ${item.nom} :`, error);
    }
  }

  // --- Slides d'accueil ---
  const slideSources = new Set<string>();
  $("img").each((_, element) => {
    const src = $(element).attr("src") ?? "";
    if (
      /\/images\/slides\/slide-/.test(src) ||
      /\/images\/(50qns-|slide-0-1|slide-1\.jpg|slide-2\.jpg)/.test(src)
    ) {
      slideSources.add(src);
    }
  });

  const slideTitres = [
    ["Bienvenue à la Maison Pathé'O", "Célébration des 50 ans au Burkina Faso"],
    ["Pathé'O, 50 ans de créations", "Un demi-siècle de gestes et de tissus"],
    ["Pathé'O, créateur africain de mode", "Depuis 1971, le fil d'une élégance"],
  ];

  const slides: SlideSeed[] = [];
  let slideIndex = 0;

  for (const src of slideSources) {
    const name = `slide-${String(slideIndex + 1).padStart(2, "0")}.webp`;
    const file = path.join(IMAGES, "slides", name);
    try {
      await downloadWebp(src, file, 1800);
      const [titre, sousTitre] = slideTitres[slideIndex % slideTitres.length];
      slides.push({
        image: `/images/slides/${name}`,
        titre,
        sousTitre,
        ordre: slideIndex,
      });
      slideIndex += 1;
    } catch (error) {
      console.warn(`Slide ignoré : ${src}`, error);
    }
    if (slideIndex >= 8) break;
  }

  // --- Personnalités ---
  const personnalites: PersonnaliteSeed[] = [];
  const celebSources: string[] = [];
  $('img[src*="celebrites/celebrite"]').each((_, element) => {
    const src = $(element).attr("src");
    if (src && !celebSources.includes(src)) celebSources.push(src);
  });

  for (const [i, src] of celebSources.entries()) {
    const name = `personnalite-${String(i + 1).padStart(2, "0")}.webp`;
    const file = path.join(IMAGES, "personnalites", name);
    try {
      await downloadWebp(src, file, 900);
      personnalites.push({
        nom: `Personnalité ${String(i + 1).padStart(2, "0")}`,
        contexte: "Archives de la Maison",
        image: `/images/personnalites/${name}`,
        credit: "Crédit à confirmer",
        ordre: i,
      });
    } catch (error) {
      console.warn(`Portrait ignoré : ${src}`, error);
    }
  }

  const seed = { modeles, slides, personnalites };
  await writeFile(
    path.join(ROOT, "prisma", "seed-data.json"),
    `${JSON.stringify(seed, null, 2)}\n`,
    "utf8",
  );

  console.log(
    `Terminé : ${modeles.length} modèles, ${slides.length} slides, ${personnalites.length} personnalités.`,
  );
};

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
