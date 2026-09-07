# Déploiement indépendant sur Render

Cette version n’utilise ni ChatGPT Sites, ni les sessions ChatGPT, ni D1/R2. Elle utilise Next.js sur Node, Better Auth et une base SQLite avec documents sur un disque persistant privé.

## Publication depuis GitHub

Le fichier `render.yaml` à la racine du dépôt crée un service Node en région Frankfurt, un disque persistant et les secrets aléatoires de session/chiffrement. Le répertoire racine du service est `consulting-app`, la branche `optix-consulting-workspace`. Après intégration sur main, changer la branche suivie dans Render. Le site vitrine existant n'est pas remplacé.

1. Dans Render, créer un Blueprint depuis le dépôt `noma1523/optix-global`, branche `optix-consulting-workspace`.
2. Vérifier le plan `0.5c-512mb` et le prix du disque affichés avant validation : cette configuration utilise des ressources payantes. Aucun service n’est créé par l’écriture du YAML seule.
3. Définir `OPTIX_OWNER_EMAIL` et `OPTIX_INITIAL_PASSWORD` (12 à 128 caractères) directement dans Render. Ne pas envoyer ce mot de passe dans une conversation et ne pas le mettre dans GitHub.
4. Lancer le déploiement. L'initialisation applique les migrations et crée le premier compte uniquement s'il n'existe pas. Elle ne réinitialise pas son mot de passe aux redémarrages.
5. Ouvrir l'URL Render, se connecter avec ces identifiants puis retirer `OPTIX_INITIAL_PASSWORD` des variables. Connecter la clé OpenAI dans Paramètres si nécessaire.
6. Vérifier connexion, création d’un dossier fictif, PDF, déconnexion et persistance après redémarrage avant de saisir des dossiers réels.

`RENDER_EXTERNAL_URL` sert d’origine de confiance par défaut. Pour un domaine personnalisé, définir `BETTER_AUTH_URL` à son origine HTTPS exacte, sans slash final. Les API refusent les écritures d’une autre origine.

Le déploiement automatique est configuré sur les contrôles GitHub réussis ; il ne sera actif qu’après création du service et autorisation de son accès au dépôt. Sans service Render créé, le YAML ne constitue pas un déploiement.

## Variables

| Variable | Usage |
|---|---|
| BETTER_AUTH_SECRET | Secret de session aléatoire, au moins 32 caractères |
| BETTER_AUTH_URL | Origine HTTPS canonique facultative sur Render ; nécessaire avec un domaine personnalisé |
| OPTIX_DATA_DIR | Chemin du disque persistant, `/var/data/optix` |
| OPTIX_OWNER_EMAIL | Adresse du propriétaire à la première initialisation |
| OPTIX_INITIAL_PASSWORD | Mot de passe initial, à retirer après création du compte |
| OPTIX_ENCRYPTION_KEY | Clé AES : 32 octets base64 ou 64 caractères hexadécimaux |
| OPENAI_API_KEY | Facultatif, alternative au réglage dans l’application |

## Exploitation

Une seule instance : SQLite WAL et documents résident sur le même disque. Ne pas utiliser un service gratuit avec disque éphémère, multiplier les instances ou placer le répertoire des données dans `public`. Une montée en charge multi-instance nécessite PostgreSQL et un stockage objet partagé. Le démarrage échoue en production si le chemin persistant n'est pas configuré.

Les migrations métier sont versionnées dans `drizzle/`. L'initialisation Better Auth utilise les migrations de la version exacte verrouillée dans `package-lock.json`. Sauvegarder avant toute montée de version. Les mises à jour avec disque peuvent entraîner une interruption ; aucune haute disponibilité n'est promise.

## Sauvegarde et migration des anciens dossiers

L’ancienne instance reste distincte : aucune donnée réelle ni clé de chiffrement n’est copiée automatiquement. Avant une bascule définitive, exporter les dossiers depuis les paramètres de l’ancienne instance, récupérer les documents et préparer un import contrôlé avec réattribution de l’espace. L’export JSON n’inclut pas les fichiers originaux ni les comptes/sessions et n’est pas un import automatique.

Sur Render, sauvegarder SQLite via l’API `backup` de better-sqlite3 (jamais copier seulement le fichier SQLite pendant les écritures WAL), ainsi que le répertoire documents et la clé de chiffrement. Tester la restauration sur un volume isolé. Aucune suppression de l’ancienne instance n’est réalisée par ce déploiement.

Sources techniques : https://render.com/docs/deploy-nextjs-app ; https://render.com/docs/disks ; https://render.com/docs/blueprint-spec ; https://better-auth.com/docs/installation (consultées le 7 septembre 2026).

## Membres et récupération d’accès

Après ajout d'un membre dans les paramètres Optix, un opérateur autorisé utilise le shell privé Render avec `OPTIX_ACCOUNT_EMAIL` et `OPTIX_ACCOUNT_PASSWORD`, puis `node scripts/provision-account.mjs`. Pour réinitialiser un compte existant, définir aussi `OPTIX_RESET_PASSWORD=true`. La commande révoque toutes ses anciennes sessions. Retirer les variables ensuite et transmettre le mot de passe par un canal privé convenu. Aucun email n'est envoyé automatiquement ; le script n'est pas exposé par l'API web.
