# Vérificateur de brouillon WebVTT

Ouvrir `index.html`, coller un brouillon et lancer la vérification. La page s’exécute localement dans le navigateur sans connexion ni dépendance externe; elle ne téléverse aucun contenu.

Depuis la racine du dépôt, `python src/main.py` lance aussi un aperçu local sur `http://127.0.0.1:8000/`.

Le validateur signale quelques erreurs structurelles et avertissements de minutage. Ce n’est pas un parseur complet de la spécification W3C et ce n’est ni une garantie d’accessibilité ni une vérification des droits.
