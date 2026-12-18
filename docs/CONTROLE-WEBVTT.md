# Contrôler un brouillon WebVTT

Le format WebVTT associe du texte temporellement synchronisé à une vidéo ou à une piste audio. La [spécification W3C WebVTT](https://www.w3.org/TR/webvtt1/) décrit notamment l’en-tête `WEBVTT`, les cues et leurs minutages.

Le vérificateur du dépôt s’exécute dans le navigateur. Collez ou modifiez le texte d’un fichier `.vtt`, puis lancez le contrôle. Aucun texte n’est transmis à un serveur. L’exemple fourni est fictif.

## Ce que l’outil signale

- En-tête WebVTT manquant ou mal formé.
- Ligne de minutage absente/mal formée ou fin non postérieure au début.
- Cue sans texte.
- Chevauchement possible entre deux cues successifs.

Les chevauchements sont des avertissements à vérifier, car leur pertinence dépend du contenu et de l’usage. Ce contrôle est volontairement partiel : il ne valide pas toute la grammaire WebVTT, toutes les extensions, les régions, les styles, les balises de texte, la synchronisation avec les médias ou la conformité à un lecteur spécifique.

## Relecture des sous-titres

1. Lire chaque cue en contexte et vérifier l’orthographe, les noms et la ponctuation.
2. Comparer les temps avec le média que vous avez le droit d’utiliser.
3. Vérifier la lisibilité, la vitesse de lecture, la segmentation des phrases et la synchronisation à l’écran.
4. Ajouter les informations nécessaires aux personnes sourdes ou malentendantes, en fonction du type de sous-titrage demandé.
5. Tester le fichier exporté dans le lecteur ou la plateforme de destination.

Le validateur ne fournit, ne télécharge et ne transcrit aucun film, sous-titre commercial ou média protégé. Vérifier les droits et autorisations applicables au contenu.
