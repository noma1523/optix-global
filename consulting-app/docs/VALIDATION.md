# Validation du 7 septembre 2026

- TypeScript : compilation sans erreur.
- 9 tests unitaires : calcul monétaire, marge, taxes, validation des entrées, diagnostic multi-domaines, scénarios, permissions, ROI, recherche et segmentation des textes, absence de faux problème RH à partir du seul effectif.
- Tests SQL : acceptation conditionnée à la version du devis, refus d'une version périmée, absence de tâches en double.
- Recette dans le navigateur de prévisualisation : chargement des trois entreprises fictives, création d'un client puis d'un projet, analyse méthodologique, modification du prix Audit, sauvegarde du devis, confirmation fiscale fictive et accord fictif, passage du projet à En cours et création des neuf tâches.
- PDF : génération et extraction du texte vérifiées ; les coûts internes et la marge ne sont pas exposés dans la proposition. La devise EUR est conservée.

Le compte de recette est activable uniquement dans le serveur de développement via une variable locale ignorée par Git. La compilation de production élimine cette branche. Les données de recette locales ne sont pas transférées dans la base de production.

Non vérifié avec un service réel : appels LLM, embeddings et recherche externe (clé API non fournie), délivrance des accès à d'autres membres, restauration après incident. Aucun audit de sécurité externe ni test de charge n'a été réalisé. Cette recette ne constitue pas une certification de conformité.

## Migration indépendante

12 tests passent : invariants métier, transactions SQLite atomiques, persistance après réouverture, refus de traversée des chemins documentaires, authentification Better Auth, mot de passe incorrect refusé, inscription publique refusée, origine étrangère refusée, en-têtes d'identité ChatGPT ignorés, révocation de session et configuration HTTPS obligatoire en production. TypeScript valide. Les assertions d'authentification utilisent des secrets et des mots de passe aléatoires exclusivement dans le processus de test.

L'ancien test de navigateur Sites reste une validation historique de l'interface métier, pas une recette Render. La disponibilité d'un futur déploiement Render doit être confirmée séparément.

Recette HTTP de la compilation Next.js de production réussie : démarrage et initialisation répétés sans réinitialisation du compte, redirection vers login, refus des faux en-têtes ChatGPT, connexion par mot de passe, client et projet créés, analyse de deux domaines, devis enregistré et accepté, neuf tâches, PDF, upload et téléchargement privé, déconnexion et refus de l'ancien cookie. Le serveur et la base sont isolés et supprimés en fin de test. Exécution : `node tests/http-smoke.mjs` après le build.
