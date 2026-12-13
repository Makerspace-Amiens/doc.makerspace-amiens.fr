---
layout: documentation
hide_hero: true
component_toc: true
doc_header: true

title: Écrire son premier G-code
subtitle: "Proposé au rôle électronique : un carré, puis les initiales de l'équipe"
description: Mardi matin. Lire un programme G-code ligne par ligne, puis écrire à la main celui qui trace les initiales de l'équipe au feutre, et le vérifier dans un visualiseur avant de l'envoyer.
author: Adrien Bracq

time: 1
difficulty: 2
todo: 80

prerequisites:
  - label: La référence G-code
    link: /docs/references/software/g-code/
softwares:
  - label: Un éditeur de texte (VS Code)
    link: /docs/tutorials/software/vscode-platformio/installation-vscode/
  - label: NC Viewer, visualiseur de G-code dans le navigateur
    link: https://ncviewer.com/
hardwares:
  - label: Aucune machine pour cette étape
    link: ""
---

## Objectif

Cet après-midi, un logiciel écrira des milliers de lignes de G-code à la place de l'équipe. Pour pouvoir les relire, et savoir si elles sont justes, il faut d'abord en avoir écrit soi-même. Mercredi, le programme Python du projet produira lui aussi du G-code : ce qui s'apprend ici servira directement.

Cette étape se fait sans la machine, **en parallèle** des étapes 11 et 12. Le G-code se prépare et se vérifie à l'écran ; il est envoyé à la machine à l'étape 14, une fois le porte-feutre monté.

## Étapes

{% include step-tuto.html
  greyBackground=true
  title="Étape 1 : Lire le programme du carré"
  content="Ouvrez le [programme complet](/docs/references/software/g-code/#un-programme-complet) de la page G-code. Pour chaque ligne, écrivez ce que fera la machine : où se trouve l'outil avant, où il se trouve après, à quelle vitesse il s'y rend, ce que fait la broche.

Repérez les trois parties que l'on retrouve dans presque tous les programmes : l'en-tête, le travail, la fin." %}

{% include step-tuto.html
  greyBackground=true
  title="Étape 2 : L'adapter au feutre"
  content="Le programme du carré est écrit pour une fraise et pour un essai seul. Pour un tracé au feutre, trois choses changent :

- **supprimez `M3` et `M5`** : la broche ne doit pas tourner avec le porte-feutre monté ;
- **supprimez `G92 X0 Y0 Z0`** : le zéro pièce sera posé dans UGS à l'étape 14, et cette ligne le redéfinirait à l'endroit où se trouve l'outil au lancement ;
- le feutre touche le papier en `Z0` : descendez à `Z-0.5` pour appuyer légèrement, et remontez à `Z2` pour passer d'un trait à l'autre.

Enregistrez ce programme sous le nom `carre-feutre.nc`." %}

{% include step-tuto.html
  greyBackground=true
  title="Étape 3 : Écrire les initiales"
  content="Écrivez cette fois sans modèle le programme qui trace les initiales de l'équipe. Dessinez d'abord les lettres sur du papier quadrillé, avec les coordonnées de chaque point en millimètres ; le programme n'est ensuite qu'une suite de déplacements.

- Des lignes droites (`G1`) suffisent ; un arc (`G2`, `G3`) est un bonus.
- Entre deux lettres, remontez en Z avant de vous déplacer (`G0`).
- Restez dans une zone de 100 × 60 mm, dans les coordonnées positives.

Commentez chaque bloc (`; lettre A`, `; remontée`) : le programme ira dans le dépôt." %}

{% include step-tuto.html
  greyBackground=true
  title="Étape 4 : Vérifier dans un visualiseur"
  content="Collez le programme dans [NC Viewer](https://ncviewer.com/) : le tracé s'affiche, avec les déplacements rapides en pointillé. Vérifiez que les lettres sont dans le bon sens, que l'outil remonte entre les traits, et que les coordonnées extrêmes restent dans la zone prévue.

Relisez enfin les [pièges classiques](/docs/references/software/g-code/#les-pièges-classiques) : une vitesse `F` oubliée, un déplacement rapide qui traverse la pièce, un `G91` resté actif." %}

## Critères de validation

À présenter à l'encadrant :

- [ ] Le programme du carré est expliqué ligne par ligne.
- [ ] Le programme des initiales est écrit à la main, commenté, sans `M3`.
- [ ] Le tracé a été vérifié dans NC Viewer, et les deux programmes sont dans le dépôt.
