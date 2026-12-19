# DESIGN.md : La Rôtisserie de Jannah

Contrat de design commun aux deux pages (`index.html`, `carte.html`). Toute nouvelle page reprend ces jetons à l'identique.

## D'où vient la direction

L'identité vient du logo et des mots du restaurant :
- **Logo :** un coq à la crête rouge, posé dans une flamme rouge, orange et jaune, avec un drapeau tricolore, et un cœur à la place du « O ».
- **Mots du restaurant :** « Viande fraîche », « Cuisine faite maison », « Ambiance conviviale », viandes « rôties lentement au feu de nos rôtissoires ».

Le site est donc une **rôtisserie de quartier, chaleureuse et familiale** :
- un fond crème lumineux ;
- la flamme pour l'énergie ;
- leur noir pour les parties sombres ;
- leur jaune doré pour les prix.

## Couleurs

Ces valeurs sont relevées sur le logo et sur l'ancien site du restaurant.

| Nom | Hex | Rôle |
|---|---|---|
| Crème | `#fff7ea` | Fond principal (choix de lisibilité, pour que le site ne soit pas trop noir) |
| Crème 2 | `#fbecd3` | Fonds secondaires, pastilles |
| Blanc | `#ffffff` | Cartes, sections alternées |
| Noir | `#151515` | Fond du logo et de leur site : sections sombres, bandeau, fiche d'accès, pied de page |
| Rouge crête | `#c01818` | Crête du coq : début du dégradé du titre, liseré (décor uniquement) |
| Orange | `#d96736` | Leur orange, tel quel : icônes, dégradés |
| Orange bouton | `#b84f22` | Leur orange assombri, pour du texte blanc lisible (5,0:1) |
| Jaune doré | `#f2c200` | Leur jaune : étiquettes de prix, citation |
| Doré pâle | `#eedd95` | Couleur de leurs liens : accents sur fond noir |
| Bleu drapeau | `#1c3a85` | Seulement dans le liseré tricolore |
| Encre | `#1f1a15` | Texte |
| Gris | `#5e554b` | Texte secondaire |
| Filet | `#ecdcc1` | Contours fins |

## Typographie

Les deux polices sont hébergées sur le site, sans aucune requête vers Google.
- **Bricolage Grotesque, 700–800 :** titres, prix, chiffres. Une police grotesque chaleureuse au caractère « fait main ».
- **Karla, 400–700 :** texte courant et boutons.

## Formes

- Rayons : 18 px pour les cartes, 12 px pour les petits blocs, 28 px pour les grands blocs, boutons en pilule.
- Ombre chaude et douce (`--ombre`), seulement sur les cartes.
- Signature : **le liseré tricolore** (5 px) en haut de page et au-dessus du pied de page, **l'étiquette de prix dorée** et le **cercle de flamme** autour de la photo de l'accueil.

## Structure de l'accueil

1. En-tête collant, qui devient translucide au défilement.
2. Accueil : texte à gauche, photo ronde à droite dans un anneau de flamme, avec un texte qui tourne autour et deux étiquettes (10 €, 7j/7).
3. Bandeau noir défilant avec les engagements.
4. « Nos poulets rôtis » : cuisse, demi, entier.
5. « Nos formules » : 3 + 2 cartes.
6. « Chez Jannah » : section noire, photo avec effet de profondeur, citation dorée, les 3 valeurs.
7. Questions fréquentes en accordéon.
8. « Venir chez Jannah » : fiche noire (horaires, adresse, téléphone) à côté du plan, qui ne s'affiche qu'après consentement.
9. Pied de page noir.

## Mouvement

- Apparition en fondu au défilement.
- Zoom lent des photos au survol.
- Anneau qui tourne en 40 s.
- Bandeau qui défile en 38 s.
- Point « ouvert » qui pulse.

Tout le mouvement est coupé quand l'appareil demande moins d'animations (`prefers-reduced-motion`).
