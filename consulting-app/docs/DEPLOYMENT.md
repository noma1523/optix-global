# Déploiement et maintenance

## Cible actuelle

Cloudflare Workers via Sites, base D1 et stockage R2. `.openai/hosting.json` contient uniquement l’identité du site et les noms des bindings. Les secrets sont gérés par l’hébergement.

La publication suit : installation depuis lockfile, génération des migrations lorsque le schéma change, tests, compilation, commit et sauvegarde du code exact, création d’une version déployable et déploiement privé. Le système applique les migrations avant de charger le Worker.

Ne pas servir cette application par GitHub Pages : le backend, les données et l’authentification ont besoin du Worker. Le site vitrine existant peut continuer à utiliser Pages.

## Variables

| Nom | Utilité | Secret |
|---|---|---|
| OPTIX_OWNER_EMAIL | Propriétaire autorisé à initialiser l’espace | oui |
| OPTIX_ENCRYPTION_KEY | AES-GCM pour la clé fournisseur stockée | oui |
| OPENAI_API_KEY | Clé du fournisseur, alternative à Paramètres | oui |
| OPENAI_MODEL | Modèle API par défaut | non |
| DB | Binding de base D1 | infrastructure |
| BUCKET | Binding R2 | infrastructure |

Après une modification des variables d’hébergement, redéployer une version enregistrée pour appliquer la nouvelle configuration.

## Migrations

`npm run db:generate` crée les fichiers Drizzle. Vérifier le SQL et préserver les migrations déjà appliquées. Ne pas créer des tables à la volée dans les routes de production. Les données de démonstration sont insérées par une action métier authentifiée, pas dans les migrations.

## Suivi

Les erreurs de route sont affichées dans l’interface, et les actions réussies dans l’audit. La connexion d’un système de monitoring externe et d’alertes reste à réaliser. Surveiller notamment erreurs HTTP, latence IA, taille des documents, saturation de l’index, budget API et volume de base.

## GitHub et CI

Le workflow fourni vérifie TypeScript et les tests métier. La publication Sites exige ses credentials propres et ne se déclenche pas depuis une clé en clair. Le dépôt GitHub existant étant public, seuls les sources, exemples neutres et données fictives sont ajoutés. Les fichiers locaux de test, bases, clés et variables privées sont ignorés.

## Test local explicite

Le harness de recette accepte OPTIX_LOCAL_TEST_AUTH=true dans .dev.vars uniquement lorsque import.meta.env.DEV est vrai. Il utilise l’identité fictive owner@optix.example. Cette branche est éliminée de la compilation de production. Ne jamais configurer cette variable en production. Les fichiers .dev.vars sont ignorés par Git.
