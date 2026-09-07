# Optix Global — Consulting Workspace

Plateforme interne de diagnostic, chiffrage et pilotage des missions Optix Global. Interface française, dossiers persistants, connaissances contextualisées et propositions PDF.

Le site vitrine existant reste indépendant. Dans le dépôt GitHub, cette application est livrée sous `consulting-app/` sur une branche dédiée.

## Hébergement indépendant

Cette branche est préparée pour Render : Next.js / Node, connexion Optix par email et mot de passe avec Better Auth, SQLite et documents sur disque persistant. Aucun compte ChatGPT n’est nécessaire pour ouvrir cette version une fois déployée. Le plan de publication est dans `render.yaml` ; écrire ce fichier ne crée pas encore le service.

[Déployer cette branche sur Render](https://render.com/deploy?repo=https://github.com/noma1523/optix-global/tree/optix-consulting-workspace) — vérifier le coût des ressources puis renseigner les identifiants initiaux dans Render.

## Démarrer localement

Node >= 22.13, npm. Depuis le dossier application :

```sh
npm ci
cp .env.example .env
# Compléter les valeurs dans .env (secrets aléatoires et identifiants locaux)
node --env-file=.env scripts/initialize.mjs
npm run dev
```

Voir [Déploiement](docs/DEPLOYMENT.md) pour le disque persistant, la configuration Render et la création du propriétaire. Les inscriptions publiques sont désactivées. Ne jamais committer de mots de passe, clés ou bases de données.

Sans clé API, le diagnostic utilise des procédures méthodologiques explicites. Il ne prétend pas fournir une analyse générative ni une vérification externe.

## Parcours

1. Créer un client puis un projet.
2. Coller la demande et lancer l’analyse.
3. Vérifier les hypothèses et compléter les questions client.
4. Lire les procédures et la roadmap.
5. Ajuster le devis, confirmer la fiscalité et enregistrer.
6. Télécharger la proposition PDF.
7. Enregistrer l’accord client pour créer les tâches.
8. Suivre les heures et clôturer avec un bilan privé au client.

Le bouton « Charger la démonstration » crée trois sociétés fictives, neuf méthodes et trois références officielles si aucun client n’existe.

## Structure

- `app/workspace.tsx` : écrans et interactions.
- `app/api/optix/route.ts` : API, identité, validation et permissions.
- `lib/optix/engine.mjs` : calculs et méthodes déterministes.
- `lib/optix/ai.ts` : orchestration IA, récupération et recherche externe.
- `lib/optix/documents.ts`, `pdf.ts` : ingestion et proposition PDF.
- `lib/optix/store.ts`, `db/schema.ts`, `drizzle/` : données et migrations.
- `lib/optix/secrets.ts` : chiffrement des clés du fournisseur.
- `tests/` : tests des invariants métier et du rendu.

## Vérifier

```sh
npm test
npx tsc --noEmit
npm run build
```

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [API et règles métier](docs/API.md)
- [Sécurité et exploitation](docs/SECURITY.md)
- [Couverture et limites](docs/COVERAGE.md)
- [Déploiement](docs/DEPLOYMENT.md)

Consulter la couverture avant toute mise en service élargie. Les devis initiaux sont estimatifs, les connaissances ne sont pas exhaustives et la sécurité n’a pas fait l’objet d’un audit indépendant.
