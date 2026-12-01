# Maison Pathé'O - prototype sans CMS

Prototype de refonte codé de zéro : frontend et backend dans la même
application Next.js, base de données locale, et Silo (compatible S3) pour les
fichiers. Aucun abonnement, aucun CMS.

## Stack

| Brique | Choix |
|---|---|
| Frontend | Next.js 16, React 19, Tailwind CSS 4 |
| Backend | Route Handlers Next.js, Prisma |
| Base de données | SQLite pour la démo, PostgreSQL en production |
| Fichiers | Silo ou MinIO, API S3 |
| Validation | Zod |
| Images | Photos d'archives récupérées depuis patheo.fr, converties en WebP |

## Démarrage rapide

```bash
npm install
cp .env.example .env
npm run db:push
npm run db:seed
npm run dev
```

Ouvrir http://localhost:3000.

Le prototype fonctionne sans Docker et sans Silo : les images sont dans
`public/images`. Silo sert dès que vous voulez tester l'envoi de fichiers.

## Silo en local

Deux options.

### 1. Un MinIO ou un Silo tourne déjà sur la machine

C'est le cas sur ce poste : MinIO écoute sur le port 9000. Les buckets
`patheo-public`, `patheo-private` et `patheo-uploads` ont été créés, et
`patheo-public` est lisible publiquement. Le fichier `.env` pointe dessus.

### 2. Lancer le stockage avec Docker

```bash
docker compose up -d silo silo-init
```

- API S3 : http://localhost:9010
- Console : http://localhost:9011
- Identifiants : ceux de `.env` (`minioadmin` / `minioadmin` sur ce poste)

Les ports 9010 et 9011 évitent le conflit avec un MinIO déjà installé sur le
port 9000. Dans ce cas, modifiez `.env` :

```bash
SILO_ENDPOINT="http://localhost:9010"
SILO_PUBLIC_URL="http://localhost:9010/patheo-public"
```

Les buckets sont créés automatiquement. Le bucket public est lisible en
lecture seule.

Pour lancer aussi l'application dans Docker :

```bash
docker compose --profile app up --build
docker compose exec web npm run db:seed
```

## Pages

| Route | Contenu |
|---|---|
| `/` | Accueil, hero, pièces à la une, Le Fil, ateliers, journal, presse, Passeport |
| `/collections` | Les trois univers et toutes les pièces |
| `/collections/[categorie]` | Femme, homme, pièces mixtes, avec filtres par type |
| `/collections/[categorie]/[slug]` | Fiche pièce, panier, accordéons, pièces similaires |
| `/sur-mesure` | L'Atelier, parcours en 4 étapes et formulaire de rendez-vous |
| `/maison` | Histoire, chronologie, engagements, personnalités |
| `/maison/presse` | Presse classée par rubrique |
| `/ateliers` et `/ateliers/[slug]` | Les onze ateliers |
| `/journal` et `/journal/[slug]` | Articles éditoriaux |
| `/passeport` | Passeport Pathé'O et vérification de démonstration |
| `/contact` | Formulaire, coordonnées, FAQ |
| `/recherche` | Recherche dans les pièces |
| `/panier` | Panier local et commande simulée |

## API

| Route | Rôle |
|---|---|
| `POST /api/contact` | Enregistre un message ou une inscription newsletter |
| `POST /api/commande` | Calcule le total côté serveur et enregistre la commande |
| `POST /api/upload` | Génère une URL présignée pour envoyer un fichier vers Silo |

L'API d'upload est protégée par l'en-tête `x-admin-token`, à remplacer par une
vraie authentification avant toute mise en ligne.

Exemple :

```bash
curl -X POST http://localhost:3000/api/upload \
  -H "content-type: application/json" \
  -H "x-admin-token: patheo-demo-admin" \
  -d '{"cle":"modeles/nouvelle-piece.webp","type":"image/webp"}'
```

## Données de démonstration

```bash
npm run scrape     # récupère les 49 modèles, 8 slides, 10 portraits
npm run db:reset   # recrée la base et réimporte les données
```

Les noms des modèles et les photos viennent du site public actuel. Les prix
sont **indicatifs** et servent uniquement à montrer le parcours d'achat. Les
textes, dates et crédits photo doivent être validés avec la Maison avant toute
mise en ligne.

## Ce qui est simulé

- Le paiement : aucune transaction réelle.
- Les e-mails : les messages sont enregistrés en base, pas envoyés.
- La vérification du Passeport : un seul code de démonstration, `1971-001`.
- La prise de rendez-vous : la demande est enregistrée, sans calendrier relié.
- Les prix et disponibilités.

## Passer en production

1. Remplacer SQLite par PostgreSQL dans `prisma/schema.prisma`.
2. Ajouter une authentification pour l'espace d'administration (Auth.js).
3. Brancher un vrai paiement (CinetPay pour le mobile money, Stripe pour les cartes).
4. Envoyer les e-mails via Brevo ou Resend.
5. Ajouter un CDN devant Silo pour les images.
6. Mettre en place les sauvegardes de la base et du bucket.
7. Écrire les pages légales définitives et le bandeau cookies.

Le code reste le même : seules les briques d'infrastructure changent.
