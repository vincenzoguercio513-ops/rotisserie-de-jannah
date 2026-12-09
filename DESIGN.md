# DESIGN.md — La Rôtisserie de Jannah

## Idée
Une rôtisserie de quartier : le site se lit comme la carte imprimée posée sur le comptoir.
Les prix sont le contenu principal. Des listes avec points de conduite (« Poulet entier ....... 10 € »),
de vraies photos des plats, des filets fins. Pas de cartes flottantes, pas d'ombres, pas d'effets.

## Couleurs (rôles)
| Nom | Valeur | Rôle |
|---|---|---|
| Charbon | `#151210` | fond de l'en-tête, du bandeau d'accueil, de la section « Chez Jannah » et du pied de page |
| Papier | `#f4f1ec` | fond de toutes les sections de contenu (formules, carte, infos) |
| Encre | `#1c1814` | texte sur papier |
| Gris | `#665d55` | texte secondaire sur papier (AA) |
| Filet | `#d9d1c5` | traits et séparateurs sur papier |
| Flamme | `#e2601a` | boutons principaux uniquement ; `#b5440a` pour les prix et liens sur papier |

Le jaune et le bleu-blanc-rouge restent dans le logo, pas dans l'interface.

## Typographie
- Titres : Playfair Display 700 (600 en italique pour la seule ligne d'accroche).
- Texte : Karla 400/700, 17 px, interligne 1.6.
- Prix : Karla 700, chiffres tabulaires.
- Pas de sur-titres en capitales.

## Mise en page
- En-tête sombre, non collant. Sur mobile, un seul bouton flottant « Appeler ».
- Sections : papier ↔ charbon en alternance, pas plus de deux tons.
- Rayon : 3 px partout (photos, boutons, champs). Aucune ombre décorative.
- Listes de plats : photo carrée + nom, points de conduite, prix ; description en dessous.

## Horaires et commande
- Les horaires étant identiques tous les jours, ils s'affichent en deux créneaux (Midi / Soir), pas en tableau de 7 lignes.
- L'adresse est à côté du plan ; la commande a son propre bandeau avec le numéro en très grand.

## Mouvement
Aucune animation d'apparition. Seuls les états de survol / focus changent (couleur, soulignement).

## Signature
La ligne de prix à points de conduite, reprise partout où un prix apparaît.
