# Optix Global — Consulting Workspace

Plateforme interne de diagnostic, chiffrage et pilotage des missions Optix Global. Interface française, dossiers persistants, connaissances contextualisées et propositions PDF.

Le site vitrine existant reste indépendant. Dans le dépôt GitHub, cette application est livrée sous `consulting-app/` sur une branche dédiée.

## Démarrer

Node >= 22.13, npm. Depuis le dossier application :

```sh
npm ci
npm run dev
```

L’hébergement Sites utilise les scripts de build inclus et les liaisons `DB` / `BUCKET`. L’authentification est fournie par le dispatcher ChatGPT en production : un serveur local nu n’invente pas d’utilisateur authentifié. Pour des tests d’intégration locaux, injecter une identité fictive uniquement dans un harness de test indépendant, jamais dans le Worker de production.

## Configuration serveur

Voir `.env.example`. Configurer `OPTIX_OWNER_EMAIL` pour le propriétaire initial et `OPTIX_ENCRYPTION_KEY` (32 octets aléatoires encodés base64) comme secrets d’hébergement. Ne jamais les committer. Après connexion, le propriétaire peut saisir une clé API OpenAI dans Paramètres ; elle est chiffrée et n’est pas renvoyée au navigateur. Une variable `OPENAI_API_KEY` peut aussi être fournie directement.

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
node --test tests/optix.test.mjs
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
