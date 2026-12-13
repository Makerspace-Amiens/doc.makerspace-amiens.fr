---
layout: documentation
hide_hero: true
component_toc: true
doc_header: true

title: Poser le zéro pièce et tracer au feutre
subtitle: "Toute l'équipe : chacun pose le zéro, puis le carré et les initiales"
description: Mardi matin, toute l'équipe autour de la machine. Indiquer à la machine où se trouve la pièce, essayer le G-code à vide, puis tracer le carré et les initiales au feutre.
author: Adrien Bracq

time: 1
difficulty: 1
todo: 80

prerequisites:
  - label: Machine mise en service (étape 11)
    link: /workshops/machine-week/mardi/mettre-en-service/
  - label: Porte-feutre monté (étape 12)
    link: /workshops/machine-week/mardi/porte-feutre/
  - label: G-code du carré et des initiales vérifié (étape 13)
    link: /workshops/machine-week/mardi/premier-g-code/
softwares:
  - label: UGS (Universal G-code Sender)
    link: /docs/references/software/ugs/
hardwares:
  - label: Fraiseuse VEVOR 3018, une feuille de papier et du ruban adhésif
    link: /docs/references/machines/vevor-3018/
---

## Objectif

Les trois tâches du matin se rejoignent ici, et **toute l'équipe** se retrouve autour de la machine : chacun doit voir et comprendre ce qui s'y passe.

La machine n'a pas de capteur de fin de course : à la mise sous tension, elle ne sait pas où elle se trouve. C'est à l'équipe de lui indiquer l'origine de la pièce, le **zéro pièce**. Ce réglage se refait à chaque mise sous tension, chaque fois que la pièce bouge et chaque fois que l'outil change : c'est le geste le plus fréquent de la semaine, et **chaque membre de l'équipe le fait au moins une fois**.

## Étapes

{% include step-tuto.html
  greyBackground=true
  title="Étape 1 : Fixer la feuille"
  content="Scotchez une feuille de papier à plat sur le plateau, bords tendus. Le feutre accroche le moindre pli." %}

{% include step-tuto.html
  greyBackground=true
  title="Étape 2 : Poser le zéro pièce"
  content="1. Avec les boutons de déplacement manuel d'UGS, amenez la pointe du feutre au-dessus du coin bas gauche de la zone de tracé.
2. Descendez en Z par petits pas, jusqu'à ce que la pointe touche juste le papier.
3. Déclarez cette position comme origine, avec le bouton de remise à zéro d'UGS ou la commande `G92 X0 Y0 Z0`.
4. Remontez de quelques millimètres.

Chaque membre de l'équipe refait ce réglage à son tour, et l'équipe compare les positions obtenues : l'écart donne une idée de la précision du geste."
  image="/docs/references/software/ugs/image.png" %}

{% include step-tuto.html
  greyBackground=true
  title="Étape 3 : Essayer à vide"
  content="Tout nouveau G-code s'essaie d'abord **à vide** : l'outil passe au-dessus de la pièce sans la toucher. Remontez le feutre de 10 mm, reposez le zéro en Z à cette hauteur, et lancez le carré. Le feutre dessine le carré dans l'air : vérifiez qu'il le fait au bon endroit, dans le bon sens et sans mouvement inattendu.

Gardez une main près de l'arrêt d'urgence ou du bouton de pause d'UGS pendant chaque essai." %}

{% include step-tuto.html
  greyBackground=true
  title="Étape 4 : Tracer le carré, puis les initiales"
  content="Reposez le zéro en Z sur le papier, puis lancez le carré pour de bon. Mesurez-le au pied à coulisse : c'est une deuxième vérification des réglages de l'étape 11.

Lancez ensuite les initiales, d'abord à vide, puis sur le papier. Un tracé décalé, déformé ou dans le mauvais sens se corrige dans le programme, et se note dans le dépôt avec sa cause." %}

## Critères de validation

À présenter à l'encadrant :

- [ ] Chaque membre de l'équipe a posé le zéro pièce au moins une fois.
- [ ] Le carré est tracé et mesuré, et ses côtés font la longueur demandée.
- [ ] Les initiales sont tracées au feutre, et une photo du tracé est dans le dépôt.
