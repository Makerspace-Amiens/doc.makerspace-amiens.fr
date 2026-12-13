---
layout: documentation
hide_hero: true
component_toc: true
doc_header: true

title: Dessiner la pièce à fraiser
subtitle: "Proposé au rôle mécanique et conception : une pièce que la fraise peut produire"
description: Mardi après-midi. Dessiner en 3D une pièce à fraiser dans un bloc de mousse, en respectant ce qu'une fraiseuse trois axes peut réellement usiner, puis l'exporter pour la FAO.
author: Adrien Bracq

time: 1
difficulty: 2
todo: 80

prerequisites:
  - label: "Positionnement : CAO et impression 3D"
    link: /workshops/machine-week/lundi/positionnement-impression-3d/
softwares:
  - label: OnShape, ou le logiciel de CAO de votre choix
    link: /docs/references/software/onshape/
hardwares:
  - label: Le bloc de mousse et la fraise fournis, un pied à coulisse
    link: /ressources/tools/general/simulateur-vernier/
---

## Objectif

Écrire à la main un programme de plusieurs milliers de lignes n'aurait pas de sens. Pour une vraie pièce, le travail se fait en trois temps : la **CAO** dessine la pièce, la **FAO** calcule le chemin de la fraise et produit le G-code, la machine l'**usine**. Cette étape est la première des trois.

Une imprimante 3D ajoute de la matière où elle veut ; une fraise en enlève, en descendant toujours verticalement depuis le dessus. Une pièce qui s'imprime sans difficulté peut donc être impossible à fraiser : cette étape apprend à dessiner pour la machine qui va fabriquer. Elle se mène **en parallèle** de la prise en main de Kiri:Moto (étape 16).

| Étape | Outil | Ce qui en sort |
|---|---|---|
| **CAO** : dessiner la pièce | Logiciel de dessin 3D | Un modèle 3D (STL) |
| **FAO** : calculer le chemin de la fraise | [Kiri:Moto](https://grid.space/kiri/), gratuit, dans le navigateur | Un fichier G-code |
| **Usinage** : exécuter le G-code | UGS et la machine | La pièce |

## Étapes

{% include step-tuto.html
  greyBackground=true
  title="Étape 1 : Mesurer le brut et l'outil"
  content="Mesurez le bloc de mousse (le **brut**) dans ses trois dimensions, et relevez le diamètre de la fraise et la longueur de sa partie coupante. Ces valeurs bornent la pièce : elle doit tenir dans le brut avec une marge de 5 mm sur les côtés, et sa profondeur ne doit pas dépasser la longueur coupante de la fraise." %}

{% include step-tuto.html
  greyBackground=true
  title="Étape 2 : Dessiner pour une fraiseuse trois axes"
  content="Dessinez une pièce en relief ou en creux (un logo, un plateau à empreintes, un bas-relief) en respectant trois règles :

- **tout doit être visible depuis le dessus** : une fraise trois axes ne peut pas usiner sous un surplomb ;
- **un angle intérieur ne peut pas être plus vif que le rayon de la fraise** : prévoyez des congés au moins égaux à ce rayon, ou acceptez que le logiciel les arrondisse ;
- **une poche plus étroite que la fraise ne sera pas usinée** : vérifiez la plus petite largeur du dessin.

Gardez une pièce simple : elle doit être fraisée cet après-midi."
  image="/docs/tutorials/software/onshape/onshape-premiere-piece/2022-09-07-14-37-21.png" %}

{% include step-tuto.html
  greyBackground=true
  title="Étape 3 : Exporter"
  content="Exportez la pièce en **STL**, en millimètres, et vérifiez ses dimensions à l'import dans Kiri:Moto. Placez le fichier source et le STL dans le dépôt." %}

## Critères de validation

À présenter à l'encadrant :

- [ ] La pièce tient dans le brut mesuré, avec une profondeur inférieure à la longueur coupante de la fraise.
- [ ] Le dessin respecte les trois règles de l'usinage trois axes.
- [ ] Le fichier source et le STL sont dans le dépôt.
