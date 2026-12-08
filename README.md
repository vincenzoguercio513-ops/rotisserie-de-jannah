# La Rôtisserie de Jannah — refonte du site

Site statique (HTML/CSS/JS, sans build) pour La Rôtisserie de Jannah, Centre Commercial du Parc, 77150 Lésigny.

- `index.html` : accueil (présentation, formules, horaires, accès, contact)
- `carte.html` : la carte complète illustrée, avec navigation par catégorie
- `assets/` : styles, script, icônes (Lucide, licence ISC)

## Identité visuelle
Fond braise sombre, orange « feu de rôtissoire » et or, rappel tricolore du logo (coq flamboyant).
Typographies : Playfair Display (titres) et Karla (texte).

## Notes
- Les photos des plats sont chargées depuis le site actuel `rotisserie-de-jannah.fr`.
  Pour rendre le site autonome, copier les images dans `assets/img/` et mettre à jour les `src`.
- La balise `<meta name="robots" content="noindex">` évite que la maquette soit indexée ;
  la retirer des deux pages lors de la mise en ligne officielle.

## Déploiement
Render, « Static Site », plan gratuit : aucune commande de build, dossier publié `.`.

## Lancer en local
```
python -m http.server 8080
```
