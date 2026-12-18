# videos-platforme

🟦 **Catégorie :** Logiciel  
📁 **Secteur :** Nouvelles catégories — Vidéos  
🔗 **Lien :** https://github.com/secouworld/videos-platforme

## Description
Projets logiciels autour de la création et de la gestion vidéo.

## Vérificateur de sous-titres WebVTT hors ligne

`examples/verificateur-vtt/` valide un brouillon WebVTT saisi ou collé dans le navigateur : en-tête, ligne de minutage, ordre des temps, cues vides et chevauchements potentiels. Il n’envoie pas le texte et ne contient aucun média. Les avertissements sont des contrôles de base, pas une validation complète de la spécification.

Ouvrir `examples/verificateur-vtt/index.html` directement dans un navigateur ou depuis la racine du dépôt lancer `python src/main.py`, puis visiter `http://127.0.0.1:8000/`. Le serveur de prévisualisation se lie uniquement à `127.0.0.1`; `python src/main.py --port 8080` permet de choisir un autre port. Le format WebVTT est défini par le [W3C](https://www.w3.org/TR/webvtt1/); consulter le [guide de contrôle](docs/CONTROLE-WEBVTT.md) pour les limites et l’accessibilité des sous-titres.

Les exemples sont fictifs. L’outil n’héberge ni ne télécharge des vidéos, n’extrait pas des sous-titres et ne vérifie pas les droits des médias.

Les ressources de plateformes libres, dont PeerTube (AGPL-3.0), figurent dans [`RESSOURCES.md`](RESSOURCES.md); stockage, bande passante, modération et autorisations de contenu restent à examiner séparément.

## Classement et suivi

- **Catégorie :** Logiciel
- **Secteur :** Nouvelles catégories — Vidéos
- **Lien :** https://github.com/secouworld/videos-platforme
- **Description :** Projets logiciels autour de la création et de la gestion vidéo.

## Ressources

- [`RESSOURCES.md`](RESSOURCES.md) : référence à PeerTube et licence déclarée.
- [`docs/CONTROLE-WEBVTT.md`](docs/CONTROLE-WEBVTT.md) : démarrage, contrôles et limites du vérificateur.

## Structure

- `docs/` : documentation du projet
- `src/` : serveur local de prévisualisation
- `examples/verificateur-vtt/` : outil WebVTT autonome
- `tests/` : tests du validateur
- `scripts/` : squelette utilitaire prévu, le cas échéant
- `assets/` : emplacement de ressources à ajouter, le cas échéant

## Statut

Outil local de contrôle WebVTT disponible. La couverture est volontairement limitée et documentée; le dépôt ne fournit ni vidéo ni sous-titres tiers.
Suivi central : https://github.com/secouworld/github-sync/blob/main/GITHUB_PROJECTS_SYNC.md
