# Architecture actuelle : hébergement indépendant

Next.js / React / TypeScript sur Node 22. Better Auth remplace les sessions ChatGPT. SQLite WAL via better-sqlite3 et fichiers sur volume persistant remplacent D1/R2, avec conservation des requêtes métier préparées et transactions. Une seule instance ; pas de serveur ChatGPT ni de Cloudflare Worker requis. Voir DEPLOYMENT.md.

## Référence historique de la première version

La description ci-dessous documente le déploiement initial Sites, conservée pour comprendre la migration ; ses liaisons et son authentification ne sont plus utilisées par cette branche.

# Architecture Optix Global

## Périmètre livré

Application interne française de consulting : clients, projets, diagnostic, procédures, roadmap, tâches, devis, proposition PDF, simulation ROI, documents, chat et journal d’audit. Le site est publié en accès propriétaire privé. Ce livrable est un socle fonctionnel ; il ne constitue pas une certification de sécurité ni une base de connaissances exhaustive.

## Stack et choix

- React 19, TypeScript, Vinext compatible App Router, Vite et composants shadcn pour l’interface.
- Cloudflare Worker pour les routes serveur ; D1/SQLite et migrations Drizzle pour la persistance ; R2 pour les fichiers.
- Cette infrastructure correspond à l’hébergement disponible. PostgreSQL/Supabase n’est pas prétendu installé. Le domaine métier reste indépendant dans `lib/optix/engine.mjs` pour faciliter une migration ultérieure.
- Zod valide les entrées et les résultats structurés IA. Les calculs monétaires sont déterministes, en centimes.
- OpenAI Responses API : un passage analyste/architecte, un second passage de vérification, recherche web explicite et embeddings. Les appels nécessitent la clé de l’entreprise.
- PDF-lib génère les propositions côté serveur, en excluant la ventilation des coûts et la marge interne.

## Flux

1. Authentification ChatGPT et restriction d’accès du site.
2. Résolution du membre, de l’espace et du rôle côté serveur.
3. Validation du corps de requête et vérification de permission.
4. Lecture des données de l’espace et du client ciblé.
5. Exécution métier, stockage, journal d’audit, rafraîchissement de l’interface.

La navigation actuelle utilise des vues React et des fragments URL. Un projet ouvert n’a pas encore de lien profond individuel persistant. Le backend est regroupé sous `/api/optix` avec des actions nommées ; voir API.md.

## Données

`records` : documents métier JSON versionnés, séparés par `owner` et `kind`. Les catégories sont client, project, task, document, settings, secret, message, research. `parent` relie projet/client et tâche/projet. Les invariants parent/enfant sont contrôlés au niveau applicatif ; il n’existe pas encore de clés étrangères typées pour ces documents JSON.

`memberships` : email normalisé unique, workspace et rôle.

`chunks` : extraits documentaires, propriétaire, client éventuel, document d’origine et vecteur facultatif.

`audit` : acteur, action, cible et horodatage. Les contenus des documents et les secrets ne sont pas recopiés dans les événements.

`request_limits` : compteur de requêtes par minute. Nettoyage des fenêtres expirées lors des écritures.

Les mises à jour utilisent un numéro de version optimiste. Les migrations sont conservées dans drizzle/ et appliquées avant le déploiement.

## IA et RAG

Le moteur méthodologique sélectionne des procédures à partir des thèmes de la demande. Ce mécanisme est explicite et n’est pas présenté comme un modèle génératif. Les causes sont des hypothèses et aucun score de confiance chiffré n’est inventé.

Avec une clé API : récupération documentaire, proposition structurée, validation Zod, seconde passe indépendante de vérification, filtrage des identifiants de source. Les devis restent calculés hors LLM. Le modèle de diagnostic utilise plusieurs compétences dans un même passage ; ce n’est pas un ensemble de services agents autonomes séparés.

L’index contient des extraits de 1 600 caractères avec chevauchement de 200 caractères. Les vecteurs de 256 dimensions sont stockés dans D1 ; le classement cosinus s’exécute sur un ensemble borné à 1 000 extraits. Sans vecteurs, une recherche lexicale est utilisée. Il ne s’agit pas d’une base vectorielle à grande échelle. Au-delà de ce volume, prévoir Vectorize ou pgvector, index hybride et pagination.

L’ingestion est synchrone. PDF texte, DOCX, XLSX, TXT, MD, CSV et JSON sont acceptés, sous limites de taille. Les scans nécessitent un OCR externe. Le traitement XLSX initial extrait des textes XML, pas un modèle de cellules ni des formules recalculées. Ajouter un parseur métier avant toute analyse financière d’un classeur. Les URL sont conservées comme références ; aucun robot de collecte automatique ne parcourt ces sites.

Une panne d’embeddings laisse une recherche lexicale disponible. Il n’y a pas encore de réindexation automatique des anciens documents après connexion de la clé. Les appels IA restent synchrones : une file durable, retries idempotents et écran de jobs sont nécessaires pour de gros volumes.

## Confidentialité et réutilisation

La récupération documentaire filtre systématiquement `owner` et `client_id`. Un bilan terminé reste limité à son client. Il peut être réutilisé par le même client. Le partage interclients exige une rédaction anonymisée manuelle dans une méthode générale. Aucune anonymisation automatique n’est présentée comme sûre.

## Évolutions prioritaires

Avant un usage d’équipe à grande échelle : affectations projet par utilisateur, tests de restauration, politique de conservation, pagination serveur, index vectoriel dédié, jobs durables, OCR sécurisé, notifications, édition avancée des phases, véritable module factures et historique complet des versions. La matrice de couverture décrit chaque limite sans masquer les fonctionnalités non livrées.
