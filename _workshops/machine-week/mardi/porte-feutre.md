---
layout: documentation
hide_hero: true
component_toc: true
doc_header: true

title: Fabriquer le porte-feutre
subtitle: "Proposé au rôle mécanique et conception : un premier outil sur l'axe Z"
description: Mardi matin. Dessiner en 3D et imprimer un support qui fixe un feutre sur l'axe Z de la fraiseuse, sans démonter la broche, pour tracer le premier G-code.
author: Adrien Bracq

time: 2
difficulty: 2
todo: 80

prerequisites:
  - label: "Positionnement : CAO et impression 3D"
    link: /workshops/machine-week/lundi/positionnement-impression-3d/
softwares:
  - label: OnShape, ou le logiciel de CAO de votre choix
    link: /docs/references/software/onshape/
  - label: Le trancheur de l'imprimante
    link: /docs/tutorials/production/imprimer-une-piece/
hardwares:
  - label: Une imprimante 3D du MakerSpace
    link: /docs/tutorials/production/imprimer-une-piece/
  - label: Un feutre et un pied à coulisse
    link: /ressources/tools/general/simulateur-vernier/
---

## Objectif

Avant de fraiser une vraie pièce, l'équipe vérifie son G-code en le faisant **tracer au feutre** sur une feuille : une erreur se voit sur le papier, sans rien casser. Or la broche tient sa fraise dans une pince prévue pour des queues de quelques millimètres, où un feutre ne se serre pas. Il faut donc un **support qui fixe un feutre sur l'axe Z**.

C'est le premier outil monté sur la machine par l'équipe, et un entraînement direct pour celui de mercredi : mêmes contraintes d'encombrement, de fixation et de course en Z. Cette étape se mène **en parallèle** des étapes 11 et 13, et le support doit être prêt pour l'étape 14, avant la fin de la matinée.

## Étapes

{% include step-tuto.html
  greyBackground=true
  title="Étape 1 : Mesurer ce qui entoure l'outil"
  content="Machine hors tension, relevez au pied à coulisse le diamètre du corps de la broche et de son support, le diamètre du feutre, et la place disponible autour de la broche jusqu'au plateau.

Ces mesures fixent les dimensions du porte-feutre : relevez-les avant de dessiner quoi que ce soit." %}

{% include step-tuto.html
  greyBackground=true
  title="Étape 2 : Concevoir le support"
  content="Quelques questions à trancher avant de dessiner :

- où fixer le support sans démonter la broche, et comment le serrer (collier, vis, emboîtement) ?
- comment la pointe du feutre reste-t-elle verticale et à une position connue par rapport à l'axe de la broche ?
- que se passe-t-il si le feutre descend un peu trop bas : casse-t-il, ou peut-il reculer ? Un feutre monté coulissant, rappelé par un élastique ou un ressort, pardonne les erreurs de zéro en Z ;
- combien de temps dure l'impression ? Un support simple, imprimé en moins d'une heure, vaut mieux qu'un support parfait qui ne sera pas prêt.

Les [règles de conception pour l'impression 3D](/docs/how-to-guides/3d-printing-design-rules/) aident à dimensionner les jeux et les épaisseurs."
  image="/docs/tutorials/software/onshape/onshape-premiere-piece/2022-09-07-14-37-21.png" %}

{% include step-tuto.html
  greyBackground=true
  title="Étape 3 : Imprimer"
  content="Tranchez la pièce en choisissant une orientation qui évite les supports et rend solides les parties qui serrent, puis lancez l'impression. Profitez de l'attente pour aider à l'écriture du G-code des initiales (étape 13).

Procédure : [imprimer une pièce](/docs/tutorials/production/imprimer-une-piece/)."
  image="/docs/tutorials/production/imprimer-une-piece/Sliced_Benchy.png" %}

{% include step-tuto.html
  greyBackground=true
  title="Étape 4 : Monter et vérifier"
  content="Machine hors tension, montez le support et le feutre. Vérifiez que le feutre est vertical, qu'il ne bouge pas quand on le pousse latéralement, et que la pointe descend assez bas pour toucher le plateau sans que la broche ou le support ne heurtent quoi que ce soit.

Si un ajustement est nécessaire, notez-le : il sera corrigé dans le fichier, et l'outil de mercredi en profitera." %}

## Critères de validation

À présenter à l'encadrant :

- [ ] Le fichier 3D du porte-feutre est dans le dépôt, avec les mesures qui l'ont dimensionné.
- [ ] Le porte-feutre est imprimé et monté sur la machine, feutre vertical et sans jeu.
- [ ] Les choix de conception (fixation, rattrapage en Z) sont expliqués dans le dépôt, avec une photo du montage.
