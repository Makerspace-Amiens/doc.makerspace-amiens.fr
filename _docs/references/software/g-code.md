---
layout: documentation
hide_hero: true
component_toc: true
doc_header: true

title: G-code
subtitle: Le langage des machines à commande numérique
description: Comment se lit une ligne de G-code, les commandes utiles sur une machine GRBL (déplacements, coordonnées, broche) et les pièges classiques.
author: Adrien Bracq

todo: 60
---

## Présentation

Le **G-code** est le langage que comprennent la plupart des machines à commande numérique : fraiseuses, imprimantes 3D, découpeuses laser, traceurs. Un programme G-code est un simple fichier texte (extension `.nc`, `.gcode` ou `.ngc`), lu ligne par ligne. Chaque ligne dit à la machine **où aller**, **à quelle vitesse** et **quoi faire** une fois arrivée.

Le G-code est rarement écrit à la main : un logiciel de FAO (pour une fraiseuse) ou un trancheur (pour une imprimante 3D) le produit à partir d'une pièce dessinée. Savoir le lire reste indispensable pour comprendre ce que fait la machine, repérer une erreur avant qu'elle ne casse une fraise, ou écrire soi-même un programme simple.

Cette page décrit le G-code tel que l'interprète [GRBL 1.1](/docs/references/software/grbl-1-1/), le firmware des petites fraiseuses comme la [VEVOR 3018](/docs/references/machines/vevor-3018/). D'une machine à l'autre, l'essentiel est le même, mais certains détails changent (voir [Différences entre machines](#différences-entre-machines)).

## Comment une ligne est exécutée

Le logiciel d'envoi (UGS, gSender, Candle) transmet le programme à la carte de la machine, une ligne à la fois. La carte interprète chaque ligne, commande les moteurs ou la broche, puis répond `ok` pour recevoir la suivante.

{% include gcode-flow.html %}

## Anatomie d'une ligne

Une ligne est une suite de **mots**. Un mot, c'est une lettre suivie d'un nombre.

```text
G1 X50 Y10 F600   ; premier côté du carré
```

| Mot | Lettre | Signification |
|---|---|---|
| `G1` | G | Commande de déplacement : ligne droite à vitesse de travail |
| `X50` | X | Position à atteindre sur l'axe X : 50 mm |
| `Y10` | Y | Position à atteindre sur l'axe Y : 10 mm |
| `F600` | F | Vitesse d'avance : 600 mm/min |
| `; premier...` | | Commentaire, ignoré par la machine |

Les lettres les plus courantes :

| Lettre | Rôle |
|---|---|
| `G` | Commande générale (déplacement, unités, système de coordonnées) |
| `M` | Commande machine, dite « auxiliaire » (broche, arrosage, fin de programme) |
| `X`, `Y`, `Z` | Coordonnées des axes |
| `I`, `J` | Position du centre d'un arc, par rapport au point de départ |
| `F` | Vitesse d'avance (*feed*), en mm/min |
| `S` | Vitesse ou puissance de la broche (*speed*) |
| `P` | Paramètre, par exemple la durée d'une pause |

Les commentaires s'écrivent après un `;` ou entre parenthèses : `(ceci est un commentaire)`. L'ordre des mots dans une ligne n'a pas d'importance, mais l'usage est de commencer par la commande (`G` ou `M`).

## Commandes modales

La plupart des commandes sont **modales** : elles restent actives jusqu'à ce qu'une autre commande du même groupe les remplace. C'est pour cela qu'un programme ne répète pas `G1` ni `F600` à chaque ligne :

```text
G1 X50 Y10 F600   ; G1 et F600 deviennent actifs
X50 Y50           ; toujours en G1, toujours à 600 mm/min
X10 Y50
G0 Z5             ; G0 remplace G1
```

Pratique, mais piège classique : une ligne se comprend seulement en connaissant les lignes précédentes. Avant de modifier un programme au milieu, relire ce qui est actif à cet endroit.

## Les commandes utiles

### Déplacements

| Commande | Rôle | Exemple |
|---|---|---|
| `G0` | Déplacement **rapide**, à la vitesse maximale de la machine. Jamais dans la matière | `G0 X10 Y10` |
| `G1` | Déplacement en **ligne droite** à la vitesse `F`. Pour usiner | `G1 X50 F600` |
| `G2` | **Arc** dans le sens des aiguilles d'une montre | `G2 X50 Y30 I10 J0` |
| `G3` | **Arc** dans le sens inverse des aiguilles d'une montre | `G3 X10 Y30 I-10 J0` |
| `G4` | **Pause**, durée en secondes avec `P` | `G4 P1.5` |

Pour un arc, `X` et `Y` donnent le point d'arrivée, `I` et `J` la position du centre **par rapport au point de départ**. Un cercle complet revient à son point de départ :

```text
G0 X10 Y30        ; point de départ, sur le cercle
G2 X10 Y30 I20 J0 ; cercle complet de rayon 20 mm, centré en X30 Y30
```

### Unités et coordonnées

| Commande | Rôle |
|---|---|
| `G21` | Unités en millimètres |
| `G20` | Unités en pouces (à éviter : toujours commencer un programme par `G21`) |
| `G90` | Coordonnées **absolues** : `X10` veut dire « aller à la position X = 10 » |
| `G91` | Coordonnées **relatives** : `X10` veut dire « avancer de 10 mm en X » |
| `G92` | Déclare la position actuelle comme nouvelle valeur : `G92 X0 Y0 Z0` place l'origine là où se trouve l'outil |
| `G54` | Système de coordonnées pièce n° 1 (actif par défaut) |
| `G10 L20 P1` | Enregistre l'origine pièce dans `G54` : `G10 L20 P1 X0 Y0 Z0` |
| `G53` | Coordonnées machine, pour la seule ligne où il apparaît |

`G92` et `G10 L20` font presque la même chose. La différence : l'origine posée par `G10 L20` est enregistrée dans la carte et survit à une mise hors tension, celle de `G92` est perdue.

### Broche et accessoires

| Commande | Rôle | Exemple |
|---|---|---|
| `M3` | Broche en marche, sens horaire, à la valeur `S` | `M3 S1000` |
| `M4` | Broche en marche, sens antihoraire | `M4 S1000` |
| `M5` | Broche à l'arrêt | `M5` |
| `M8` | Arrosage en marche (si la machine en a un) | `M8` |
| `M9` | Arrosage à l'arrêt | `M9` |

La valeur de `S` qui correspond à 100 % de la broche est un réglage de GRBL (`$30`, souvent 1000 ou 10000). `M3 S500` vaut donc 50 % si `$30=1000`, mais 5 % si `$30=10000` : vérifier ce réglage sur la machine.

### Déroulement du programme

| Commande | Rôle |
|---|---|
| `M0` | Pause : la machine attend une reprise (bouton du logiciel ou `RUN`) |
| `M2` ou `M30` | Fin du programme |

## Le repère de la machine

- **X** va de gauche à droite, **Y** d'avant en arrière, **Z** de bas en haut.
- Les coordonnées décrivent la position de l'**outil par rapport à la pièce**. Sur une machine dont le plateau bouge (comme l'axe Y de la VEVOR 3018), c'est le plateau qui se déplace quand l'outil semble avancer en Y : les deux sens paraissent inversés. Faire un petit déplacement pour vérifier le sens avant de lancer un programme.
- Le **Z0** est en général pris à la surface de la pièce : un `Z` positif est au-dessus, un `Z` négatif est dans la matière.

## Un programme complet

Un carré de 40 mm de côté, fraisé à 1 mm de profondeur. C'est le programme suivi par l'animation plus haut.

```text
G21 G90          ; millimètres, coordonnées absolues
G92 X0 Y0 Z0     ; la position actuelle de l'outil devient l'origine
G0 Z5            ; monter à 5 mm au-dessus de la pièce
G0 X10 Y10       ; aller au premier coin
M3 S1000         ; broche en marche
G1 Z-1 F200      ; descendre de 1 mm dans la matière, lentement
G1 X50 Y10 F600  ; usiner les quatre côtés
G1 X50 Y50
G1 X10 Y50
G1 X10 Y10
G0 Z5            ; sortir de la matière
M5               ; broche à l'arrêt
G0 X0 Y0         ; retour à l'origine
M30              ; fin du programme
```

Trois parties se retrouvent dans presque tous les programmes :

1. **un en-tête**, qui fixe les unités et le mode de coordonnées ;
2. **le travail**, encadré par la mise en marche et l'arrêt de la broche ;
3. **une fin**, qui dégage l'outil et arrête tout.

## Les pièges classiques

| Situation | Ce qui se passe | Comment l'éviter |
|---|---|---|
| `G1` sans vitesse `F` définie | GRBL refuse la ligne (`error:22`) | Donner `F` au premier `G1` du programme |
| `G0` vers un point situé dans la matière | La fraise traverse la pièce à pleine vitesse | Toujours remonter en Z (`G0 Z5`) avant un `G0` en X ou Y |
| `G91` resté actif | Toutes les coordonnées suivantes sont lues comme des déplacements relatifs | Commencer chaque programme par `G90` |
| Origine mal placée | Le programme s'exécute au mauvais endroit, ou dans le plateau | Vérifier le zéro pièce, et faire un essai à vide (outil relevé) |
| Point hors de la zone de travail | Sans fins de course, l'axe force en butée | Vérifier les coordonnées extrêmes du programme avant de le lancer |

## Différences entre machines

Le G-code de base (`G0`, `G1`, `G90`, `M3`...) est commun, mais chaque firmware a ses variantes. Un programme écrit pour une machine ne fonctionne pas forcément sur une autre.

| Point | GRBL (fraiseuses, lasers) | Marlin (imprimantes 3D) |
|---|---|---|
| Pause `G4` | `P` en secondes | `P` en millisecondes, `S` en secondes |
| Commandes propres | Réglages par `$` (`$$`, `$X`, `$H`) | Codes `M` nombreux (`M104` chauffe de la buse, `M140` du plateau...) |
| Axe supplémentaire | Aucun | `E` pour l'extrudeuse |

## Ressources

- [Liste des commandes prises en charge par GRBL 1.1](https://github.com/gnea/grbl/wiki/Grbl-v1.1-Commands)
- [Codes d'erreur et d'alarme de GRBL 1.1](https://github.com/gnea/grbl/wiki/Grbl-v1.1-Interface)
- [G-code sur Wikipédia](https://fr.wikipedia.org/wiki/Programmation_de_commande_numérique)
- [NC Viewer](https://ncviewer.com/) : visualiser un G-code dans le navigateur, sans machine
