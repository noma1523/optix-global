# Authentification actuelle

Les API exigent une session Better Auth. Les anciens en-têtes d’identité ChatGPT sont ignorés. `/api/auth/*` gère la connexion et la déconnexion ; `/login` est public, `/` redirige les visiteurs non connectés. Les permissions métier restent contrôlées côté serveur.

# API et règles métier

Toutes les requêtes passent par `/api/optix`. Les identités ne viennent jamais du JSON envoyé par le navigateur : elles proviennent des en-têtes injectés par la plateforme. Un accès direct au Worker en dehors du dispatcher ne doit pas être exposé.

GET renvoie clients, projets, tâches, métadonnées documentaires, paramètres non secrets, messages et journal. GET `?download=<id>` vérifie la propriété du document et renvoie le fichier privé.

POST utilise JSON `{action, ...payload}` sauf uploads multipart.

| Action | Permission | Charge utile principale |
|---|---|---|
| client | project | data, id/version facultatifs |
| project | project | data: name, clientId, brief |
| analyze | ai | id du projet |
| quote | price | id, version, data (devis) |
| accept | price | id, confirmation de l’accord |
| task | task | id, version, data: status, actualHours, due |
| notes | project | id, version, notes |
| complete | project | id, lesson |
| document | knowledge | data: name, category, content, url, clientId |
| chat | ai | message, projectId facultatif |
| research | ai | query publique |
| settings | admin | data: model, research |
| connect-ai | admin | key, transmise par HTTPS, chiffrée avant stockage |
| member | admin | email, role |
| seed | admin | aucun ; seulement si aucun client |
| export | admin | aucun ; export JSON sans secrets |
| pdf | read | id ; binaire application/pdf |

Upload : FormData avec file, category et clientId facultatif. Les fichiers sont stockés dans R2 ; l’extraction remplit les chunks dans D1. Un échec d’extraction conserve l’original avec un statut À traiter.

Les erreurs de validation sont des réponses JSON `{error}`. L’interface conserve les saisies et affiche l’erreur. Les secrets ne sont jamais inclus dans les réponses de configuration.

## Devis

Coût direct = somme des quantités × coûts unitaires, arrondie au centime par ligne.

Réserve = coût × taux de risque. Prix HT = (coût + réserve) / (1 − taux de marge sur vente). Taxe = prix HT × taux. Total = HT + taxe.

Le taux fiscal initial 0 % n’est pas une recommandation fiscale : `taxConfirmed=false`. L’accord client exige une confirmation fiscale et une référence explicite. Un devis accepté est figé ; la réanalyse est refusée. Les phases deviennent des tâches aux IDs stables pour éviter les doublons.

Les tarifs de départ sont des hypothèses de démonstration, pas des prix de marché. Les scénarios changent les jours et le périmètre. Ils ne calculent pas encore automatiquement tous les facteurs de staffing, déplacements, risque réglementaire et charge par utilisateur : ces postes sont à affiner manuellement.

## ROI

Gain mensuel net = économies + marge additionnelle − coûts récurrents.
ROI annuel = (12 × gain net − investissement) / investissement.
Payback = investissement / gain mensuel, uniquement si le gain est positif.
Cette simulation est actuellement locale à l’écran et doit être reportée dans les notes pour conserver les hypothèses.
