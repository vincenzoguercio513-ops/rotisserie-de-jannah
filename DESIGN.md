# DESIGN.md : La Rôtisserie de Jannah

Contrat de design commun aux deux pages (`index.html`, `carte.html`). Toute nouvelle page reprend ces jetons à l'identique.

## D'où vient la direction

L'identité vient du logo et des mots du restaurant :
- **Logo :** un coq à la crête rouge, posé dans une flamme rouge, orange et jaune, avec un drapeau tricolore, et un cœur à la place du « O ».
- **Mots du restaurant :** « Viande fraîche », « Cuisine faite maison », « Ambiance conviviale », viandes « rôties lentement au feu de nos rôtissoires ».

Le site est donc une **rôtisserie de quartier, chaleureuse et familiale** :
- un fond crème lumineux ;
- la flamme pour l'énergie ;
- le bleu France comme couleur sombre, à la place du noir ;
- le doré de la peau du poulet pour les prix.

## Couleurs

| Nom | Hex | Rôle |
|---|---|---|
| Crème | `#fff7ea` | Fond principal |
| Crème 2 | `#fbecd3` | Fonds secondaires, pastilles |
| Blanc | `#ffffff` | Cartes, sections alternées |
| Bleu France | `#13285e` | Sections sombres, fiche d'accès, pied de page, bandeau |
| Rouge crête | `#d62828` | Début du dégradé du titre, liseré tricolore |
| Flamme (bouton) | `#c2410c` | Boutons d'action (texte blanc, 5,2:1) |
| Flamme vive | `#f26b1d` | Icônes, dégradés décoratifs (jamais sous du texte) |
| Doré | `#fcbf49` | Étiquettes de prix, citation, accents sur le bleu |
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
3. Bandeau bleu défilant avec les engagements.
4. « Nos poulets rôtis » : cuisse, demi, entier.
5. « Nos formules » : 3 + 2 cartes.
6. « Chez Jannah » : section bleue, photo avec effet de profondeur, citation dorée, les 3 valeurs.
7. Questions fréquentes en accordéon.
8. « Venir chez Jannah » : fiche bleue (horaires, adresse, téléphone) à côté du plan, qui ne s'affiche qu'après consentement.
9. Pied de page bleu.

## Mouvement

- Apparition en fondu au défilement.
- Zoom lent des photos au survol.
- Anneau qui tourne en 40 s.
- Bandeau qui défile en 38 s.
- Point « ouvert » qui pulse.

Tout le mouvement est coupé quand l'appareil demande moins d'animations (`prefers-reduced-motion`).
