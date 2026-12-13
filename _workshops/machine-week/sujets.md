---
layout: documentation
hide_hero: true
component_toc: true
doc_header: true

title: Les missions
subtitle: Cinq façons de détourner la fraiseuse
description: Les cinq missions de la Machine Week, au choix des équipes, avec pour chacune l'outil à concevoir, le rôle du programme Python et le critère de réussite.
author: Adrien Bracq

todo: 40
---

## Le principe

À partir du mercredi, la fraise laisse sa place à un outil conçu par l'équipe. La machine l'amène à des endroits précis, et le G-code lui dit quoi faire une fois sur place. Le G-code n'est plus écrit à la main ni produit par un logiciel de FAO : c'est un **programme Python**, écrit par l'équipe, qui le génère.

Chaque équipe choisit sa mission le mercredi matin, avec l'encadrant. Cinq équipes, cinq missions : **chaque équipe a une mission différente**. Le vendredi, la démo montre ainsi cinq détournements différents de la même machine.

| Mission | Outil | Électronique | Programme | Difficulté |
|---|---|---|---|---|
| [Prendre et ranger](#prendre-et-ranger) | Ventouse | Pompe à vide sur la sortie actionneur | Liste de déplacements | Moyenne |
| [Tamponner une image](#tamponner-une-image) | Tampon encreur | Aucune | Image convertie en grille | Facile |
| [Dessiner en pointillé](#dessiner-en-pointillé) | Feutre | Aucune | Photo convertie en points | Facile à moyenne |
| [Jouer au morpion](#jouer-au-morpion) | Ventouse | Pompe à vide sur la sortie actionneur | Logique de jeu et déplacements | Difficile |
| [Mesurer une surface](#mesurer-une-surface) | Pointe de contact | Micro-interrupteur sur l'entrée de mesure | Dialogue avec la machine, carte du relief | Difficile |

## Ce qui est commun à toutes les missions

- **La fixation de l'outil sur l'axe Z** reprend le principe du porte-feutre du mardi.
- **Un seul actionneur au plus**, branché sur la **sortie actionneur** préparée par l'encadrant : 12 V, mis en marche par `M3 S1000` et arrêté par `M5`. Rien ne se branche directement sur la carte de commande (voir [la page du mercredi](/workshops/machine-week/jours/mercredi/#prévoir-la-commande-de-loutil)).
- **Le programme Python** écrit un en-tête, répète un motif de G-code pour chaque point, puis écrit une fin. Le G-code produit est vérifié dans [NC Viewer](https://ncviewer.com/), puis essayé au feutre avant le premier vrai passage.
- **Le critère de réussite** est fixé dans le cahier des charges du mercredi et mesuré pendant la démo du vendredi.
- **Les limites de la machine** s'appliquent : 40 mm de course en Z, 30 × 18 cm de surface, aucune fin de course.

Choisir une mission, c'est surtout choisir où se trouvera la difficulté : dans la mécanique de l'outil, dans l'électronique, ou dans le programme. Une équipe qui hésite a intérêt à prendre une mission plus simple et à la pousser plus loin : une mission facile, réussie et mesurée vaut mieux qu'une mission difficile qui ne fonctionne pas le vendredi.

## Prendre et ranger

**La mission** : déplacer des jetons d'une grille de départ vers des positions d'arrivée, dans un ordre donné, comme une machine qui range des composants ou trie des pièces.

**L'outil** : une petite ventouse au bout de l'axe Z, reliée par un tuyau à une pompe à vide branchée sur la sortie actionneur. `M3` aspire et prend le jeton, `M5` coupe la pompe et le lâche.

**Le programme** : il lit une liste de déplacements (de telle case vers telle case) et génère pour chacun la séquence complète : aller au-dessus du jeton, descendre, aspirer, attendre, remonter, aller à l'arrivée, descendre, lâcher, remonter.

**Le critère de réussite** : le nombre de jetons bien posés sur dix, et le temps total.

**Les points délicats** :

- quand la pompe s'arrête, le vide peut tenir dans le tuyau et le jeton ne tombe pas : prévoir une petite fuite (un trou fin dans le support de la ventouse) ;
- la ventouse ne tient que sur une surface lisse et plate : dessiner les jetons en conséquence ;
- une erreur de quelques millimètres sur la position suffit à rater un jeton : mesurer les positions réelles des grilles plutôt que de les supposer.

## Tamponner une image

**La mission** : reproduire une image en pixel art, un coup de tampon par pixel, sur une feuille posée sur le plateau.

**L'outil** : un tampon carré fixé sur l'axe Z. Aucune électronique : c'est la descente en Z qui tamponne.

**Le programme** : il ouvre une image, la réduit à une petite grille (par exemple 30 × 20 pixels), décide pour chaque pixel s'il est noir ou blanc, puis génère un coup de tampon pour chaque pixel noir. La bibliothèque Python Pillow sait ouvrir et réduire une image.

**Le critère de réussite** : l'image est reconnaissable, aucun pixel n'est oublié ni décalé, et l'encre reste régulière du premier au dernier tampon.

**Les points délicats** :

- le tampon se vide : prévoir un tampon encreur sur le plateau, et faire revenir la machine s'y recharger tous les quelques coups ;
- la pression compte : trop haut, le tampon ne marque pas ; trop bas, il bave. Régler la profondeur sur des essais ;
- la taille du tampon fixe la taille du pixel : faire le calcul pour que l'image tienne dans la zone de travail.

Pour aller plus loin : plusieurs couleurs, avec un tampon et un encreur par couleur.

## Dessiner en pointillé

**La mission** : reproduire une photo (un portrait, un objet) uniquement avec des points de feutre. Plus une zone est sombre, plus les points y sont serrés.

**L'outil** : le porte-feutre du mardi, amélioré pour que la pointe touche la feuille avec une pression régulière. Aucune électronique.

**Le programme** : il ouvre la photo, la passe en niveaux de gris, puis place les points : beaucoup dans les zones sombres, peu dans les zones claires. La façon de placer les points est le cœur de la mission, et il existe de nombreuses méthodes, des plus simples (un tirage au hasard pondéré par le gris) aux plus élaborées.

**Le critère de réussite** : le sujet est reconnaissable de loin, et le dessin tient dans une durée annoncée à l'avance.

**Les points délicats** :

- le temps : chaque point demande de descendre et de remonter. Calculer la durée du tracé avant de le lancer, et limiter le nombre de points (quelques milliers au plus) ;
- l'ordre des points : les visiter au hasard fait parcourir des kilomètres à la machine. Les trier pour que chaque point soit proche du précédent ;
- le feutre s'use : un feutre neuf et une remontée en Z la plus courte possible.

## Jouer au morpion

**La mission** : faire jouer la machine au morpion contre un humain, sur un plateau posé sur la table de la fraiseuse. La machine prend ses pions dans une réserve et les pose elle-même.

**L'outil** : la même ventouse et la même pompe à vide que pour la mission « Prendre et ranger ».

**Le programme** : il connaît l'état du plateau, demande au joueur où il a joué, choisit le coup de la machine, puis génère le G-code qui va chercher un pion dans la réserve et le pose sur la bonne case. Il faut ensuite envoyer ce G-code à la machine à chaque tour.

**Le critère de réussite** : la machine joue une partie complète sans erreur de pose, et ne perd pas.

**Les points délicats** :

- c'est la mission « Prendre et ranger », plus un jeu : la prise des pions doit être fiable avant de s'occuper de la stratégie ;
- une stratégie simple suffit pour commencer (gagner si possible, sinon bloquer l'adversaire, sinon jouer au centre ou dans un coin) ;
- le passage d'un tour à l'autre : générer un petit fichier par coup et le charger dans UGS, ou faire envoyer les lignes directement par le programme.

## Mesurer une surface

**La mission** : faire de la machine un instrument de mesure. Une pointe vient toucher la surface d'un objet en une grille de points, et le programme en tire une carte du relief.

**L'outil** : une pointe montée sur un **micro-interrupteur**, fixé sur l'axe Z. Le micro-interrupteur se branche sur l'**entrée de mesure** de la carte, préparée par l'encadrant. Il n'a pas besoin d'alimentation.

**Le principe** : la commande `G38.2` fait descendre l'outil lentement jusqu'à ce que le contact se ferme. La machine s'arrête alors et renvoie la position exacte du contact, sous la forme `[PRB:x,y,z:1]`. Par exemple, `G38.2 Z-10 F50` descend d'au plus 10 mm, à 50 mm/min.

```mermaid!
flowchart LR
  A[Aller au-dessus<br>du point] --> B[G38.2<br>descendre jusqu'au contact]
  B --> C[Lire la hauteur<br>dans la réponse PRB]
  C --> D[Remonter]
  D --> E{Encore des<br>points ?}
  E -- oui --> A
  E -- non --> F[Carte du relief<br>en Python]
```

**Le programme** : c'est la mission où il est le plus riche. Les hauteurs mesurées ne sont pas dans le G-code : elles reviennent de la machine, point par point. Le programme doit donc dialoguer avec la machine (envoyer une ligne, attendre la réponse, lire la position) avec la bibliothèque Python pyserial, ou bien analyser après coup le journal de la console d'UGS. Il dessine ensuite la carte du relief, par exemple en couleurs ou en 3D.

**Le critère de réussite** : l'écart entre les hauteurs mesurées par la machine et celles mesurées au pied à coulisse sur quelques points.

**Les points délicats** :

- un micro-interrupteur se déclenche un peu après le contact réel : étalonner la mesure sur une cale de hauteur connue ;
- `ALARM:4` si le contact est déjà fermé au départ, `ALARM:5` si la pointe ne touche rien sur la distance demandée. `G38.3` fait la même mesure sans déclencher d'alarme dans ce second cas ;
- descendre lentement : la mesure est d'autant plus juste que la vitesse est faible, mais la grille prend alors plus de temps.

Pour aller plus loin : mesurer l'objet, puis faire graver ou dessiner par la machine un motif qui suit son relief.
