# Validation du 7 septembre 2026

- TypeScript : compilation sans erreur.
- 9 tests unitaires : calcul monétaire, marge, taxes, validation des entrées, diagnostic multi-domaines, scénarios, permissions, ROI, recherche et segmentation des textes, absence de faux problème RH à partir du seul effectif.
- Tests SQL : acceptation conditionnée à la version du devis, refus d'une version périmée, absence de tâches en double.
- Recette dans le navigateur de prévisualisation : chargement des trois entreprises fictives, création d'un client puis d'un projet, analyse méthodologique, modification du prix Audit, sauvegarde du devis, confirmation fiscale fictive et accord fictif, passage du projet à En cours et création des neuf tâches.
- PDF : génération et extraction du texte vérifiées ; les coûts internes et la marge ne sont pas exposés dans la proposition. La devise EUR est conservée.

Le compte de recette est activable uniquement dans le serveur de développement via une variable locale ignorée par Git. La compilation de production élimine cette branche. Les données de recette locales ne sont pas transférées dans la base de production.

Non vérifié avec un service réel : appels LLM, embeddings et recherche externe (clé API non fournie), délivrance des accès à d'autres membres, restauration après incident. Aucun audit de sécurité externe ni test de charge n'a été réalisé. Cette recette ne constitue pas une certification de conformité.
