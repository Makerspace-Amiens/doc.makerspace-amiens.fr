---
layout: documentation
hide_hero: true
component_toc: true
doc_header: true

title: Dessiner et fabriquer l'outil
subtitle: "Proposé au rôle mécanique et conception : du croquis à la pièce lancée en fabrication"
description: Mercredi après-midi. Dessiner en 3D l'outil retenu le matin, en partant de la fixation du porte-feutre, choisir le procédé de fabrication de chaque pièce et lancer la fabrication avant la fin de la journée.
author: Adrien Bracq

time: 3
difficulty: 3
todo: 80

prerequisites:
  - label: La solution retenue (étape 20)
    link: /workshops/machine-week/mercredi/esquisser-outil/
softwares:
  - label: OnShape, ou le logiciel de CAO de votre choix
    link: /docs/references/software/onshape/
hardwares:
  - label: Imprimantes 3D et découpeuse laser du MakerSpace
    link: /docs/tutorials/production/imprimer-une-piece/
---

## Objectif

L'outil est la partie visible du projet : c'est lui que la machine portera vendredi. Il doit respecter le cahier des charges, tenir dans la course en Z et se fixer solidement, mais surtout **être fabriqué à temps**. Cette étape se mène **en parallèle** de la commande de l'outil (étape 22) et du programme (étape 23) ; elle se coordonne avec l'électronique pour la place et la fixation de l'actionneur.

## Étapes

{% include step-tuto.html
  greyBackground=true
  title="Étape 1 : Partir de la fixation"
  content="Dessinez d'abord la fixation sur l'axe Z : le porte-feutre de mardi a déjà résolu ce problème, reprenez son fichier. L'outil vient ensuite se greffer dessus.

Si une pièce doit se fixer sur le châssis (un support de pompe, un guide de tuyau), les profilés 20-20 et 20-40 de la machine s'y prêtent : voir [fixer une pièce sur un profilé aluminium 20-20](/docs/how-to-guides/fixer-sur-profile-alu/)." %}

{% include step-tuto.html
  greyBackground=true
  title="Étape 2 : Dessiner l'outil"
  content="Quelques règles pour ne pas perdre de temps :

- garder des pièces **petites et simples** : une impression de deux heures ratée à 17 h ne se relance pas ;
- prévoir un **réglage** (un trou oblong, une vis) là où une cote est incertaine, en particulier la hauteur de l'outil en Z ;
- prévoir la place de l'actionneur, du tuyau ou des fils, avec le membre de l'équipe chargé de l'électronique ;
- vérifier la course en Z, outil relevé comme outil abaissé.

Pour assembler des pièces entre elles : [choisir ses vis](/docs/how-to-guides/fasteners-guide/) et [utiliser des inserts taraudés](/docs/how-to-guides/3d-printing-insert/)."
  image="/docs/tutorials/software/onshape/onshape-premiere-piece/2022-09-07-14-37-21.png" %}

{% include step-tuto.html
  greyBackground=true
  title="Étape 3 : Choisir le procédé"
  content="Pour chaque pièce, choisissez la machine selon sa forme : l'**impression 3D** pour une forme en volume, la **découpe laser** pour une pièce plate, beaucoup plus rapide. Les règles de lundi s'appliquent : [règles de conception en impression 3D](/docs/how-to-guides/3d-printing-design-rules/), kerf mesuré pour les assemblages découpés." %}

{% include step-tuto.html
  greyBackground=true
  title="Étape 4 : Lancer la fabrication"
  content="Lancez les pièces les plus longues en premier, et vérifiez le début de chaque impression : un premier calque raté se voit dans les cinq premières minutes. Notez les temps de fabrication dans le planning : ils fixent l'heure à laquelle l'outil pourra être monté." %}

## Critères de validation

À présenter à l'encadrant :

- [ ] L'outil est dessiné en 3D et ses fichiers sources sont dans le dépôt.
- [ ] Il tient dans la course en Z et se fixe sur l'axe Z.
- [ ] Sa fabrication est lancée avant la fin de la journée.
