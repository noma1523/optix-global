# Sécurité et exploitation

## Contrôles implémentés

- Identité email/mot de passe Better Auth, inscriptions publiques désactivées et comptes provisionnés côté serveur.
- Sessions serveur révocables (8 heures), cookies HttpOnly, Secure en HTTPS et SameSite. MFA propre à Optix restant à ajouter avant généralisation.
- Rôles et autorisations vérifiés sur le serveur pour les écritures.
- Filtrage de l’espace dans les requêtes et du client dans la récupération documentaire.
- Requêtes préparées, Zod, encodage React, pas d’exécution HTML des documents.
- Vérification de l’origine pour les POST navigateur, limite de fréquence et limites documentaires.
- Secrets du fournisseur côté serveur. Une clé saisie dans Paramètres est chiffrée AES-256-GCM avec IV aléatoire ; la clé maître est un secret d’hébergement séparé. Le fournisseur peut aussi être configuré par OPENAI_API_KEY.
- Journaux d’action sans clé API ; export excluant les enregistrements secrets.
- Téléchargements privés avec vérification d’appartenance et cache désactivé.

## Matrice d’écriture

| Rôle | Client/projet | Tâches | Devis | Base de connaissances | IA | Administration |
|---|---|---|---|---|---|---|
| Super Admin | oui | oui | oui | oui | oui | oui |
| Direction Optix | oui | oui | oui | oui | oui | oui |
| Consultant | oui | oui | non | oui | oui | non |
| Chef de projet | oui | oui | non | oui | oui | non |
| Technicien | non | oui | non | non | non | non |
| Commercial | non | non | oui | non | oui | non |
| Finance | non | non | oui | non | non | non |
| Lecture seule | non | non | non | non | non | non |

Dans cette version, les membres autorisés de l’espace lisent les dossiers de l’espace. L’isolation stricte par affectation individuelle de projet et les masques de lecture Finance sont à ajouter avant une ouverture large. Le déploiement indépendant initialise uniquement le compte propriétaire. Enregistrer un membre dans l’application ne crée pas son compte de connexion et n’envoie pas d’invitation. Utiliser le script de provisionnement serveur.

## Sauvegardes

Export JSON manuel dans Paramètres. Les originaux sur disque se téléchargent individuellement. Cet export ne constitue pas une sauvegarde automatique complète ni un mécanisme de restauration vérifié.

Pour l’exploitation : configurer une sauvegarde SQLite et documents indépendante, définir RPO/RTO avec Optix, tester une restauration isolée, puis documenter le résultat. Sauvegarder la clé maître séparément ; sa perte rend les clés fournisseur chiffrées inutilisables et impose leur remplacement. Aucune restauration ne doit écraser une base de production sans vérification et autorisation.

## Points à traiter avant généralisation

Audit externe, analyse des obligations locales de confidentialité et sous-traitance, politique de rétention, anti-malware fichiers, observabilité et alertes, durcissement CSP, budgets d’usage API, révocation/gestion complète des membres, tests d’intrusion, reprise après incident et gestion des demandes d’effacement.

Le RAG réduit les risques de réponses non étayées sans les éliminer. La seconde passe IA n’est pas une garantie de vérité. Validation humaine obligatoire avant un engagement client, un achat ou une décision réglementée.
