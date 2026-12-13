---
layout: documentation
hide_hero: true
component_toc: true
doc_header: true

title: Préparer le G-code avec Kiri:Moto
subtitle: "Proposé au rôle G-code et logiciel : du modèle 3D au chemin de la fraise"
description: Mardi après-midi. Calculer dans Kiri:Moto le chemin de la fraise pour la pièce en mousse, justifier les choix de coupe, puis lire le G-code produit avant de l'envoyer à la machine.
author: Adrien Bracq

time: 1
difficulty: 2
todo: 70

prerequisites:
  - label: Le G-code écrit à la main le matin (étape 13)
    link: /workshops/machine-week/mardi/premier-g-code/
softwares:
  - label: Kiri:Moto, logiciel de FAO gratuit dans le navigateur
    link: https://grid.space/kiri/
  - label: NC Viewer, visualiseur de G-code
    link: https://ncviewer.com/
hardwares:
  - label: Aucune machine pour cette étape
    link: ""
---

## Objectif

Le logiciel de **FAO** (fabrication assistée par ordinateur) transforme le modèle 3D en chemin de fraise, puis en G-code. Il ne devine rien : il a besoin de connaître la machine, le brut, la fraise et la façon de couper. Ces choix sont ceux de l'équipe, et ils sont à **justifier dans le dépôt**. Dans la mousse, une erreur ne coûte presque rien ; c'est le bon moment pour apprendre à les faire.

Cette étape commence **en parallèle** du dessin de la pièce (étape 15) : la prise en main de Kiri:Moto peut se faire sur un modèle quelconque, en attendant le STL définitif.

## Étapes

{% include step-tuto.html
  greyBackground=true
  title="Étape 1 : Décrire la machine et le brut"
  content="Ouvrez [Kiri:Moto](https://grid.space/kiri/) et passez en mode **CNC**. Choisissez une machine de type GRBL, en millimètres, et vérifiez que sa zone de travail ne dépasse pas celle de la VEVOR 3018.

Importez le STL, puis décrivez le **brut** : les dimensions du bloc de mousse mesurées à l'étape 15. Repérez où le logiciel place l'**origine** (coin ou centre du brut, dessus ou dessous) : c'est à cet endroit précis que le zéro pièce devra être posé sur la machine." %}

{% include step-tuto.html
  greyBackground=true
  title="Étape 2 : Déclarer la fraise"
  content="Déclarez la fraise montée sur la machine : son type (fraise droite ou à bout rond) et surtout son **diamètre**, mesuré au pied à coulisse. Un diamètre faux décale toutes les trajectoires de la différence." %}

{% include step-tuto.html
  greyBackground=true
  title="Étape 3 : Choisir les opérations et les paramètres de coupe"
  content="Une pièce se fraise en général en deux temps : une **ébauche** enlève vite l'essentiel de la matière en laissant une petite surépaisseur, puis une **finition** suit le contour final.

Pour chaque opération, trois paramètres sont à choisir et à justifier :

- la **vitesse d'avance** (mm/min) : trop lente, la mousse fond ou s'arrache ; trop rapide, la fraise dévie ou les moteurs perdent des pas ;
- la **profondeur de passe**, enlevée à chaque passage ;
- le **recouvrement** entre deux passages voisins, en pourcentage du diamètre.

La vitesse de rotation `S` ne doit pas dépasser la valeur de `$30` relevée lundi : c'est elle qui correspond à la vitesse maximale de la broche." %}

{% include step-tuto.html
  greyBackground=true
  title="Étape 4 : Simuler et exporter"
  content="Lancez le calcul, puis l'animation : la fraise doit enlever la matière attendue, sans passer à travers une partie de la pièce. Exportez le G-code et placez-le dans le dépôt, avec le fichier de réglages de Kiri:Moto ou des captures de chaque paramètre." %}

{% include step-tuto.html
  greyBackground=true
  title="Étape 5 : Lire le G-code produit"
  content="Ouvrez le fichier dans un éditeur et dans [NC Viewer](https://ncviewer.com/). Retrouvez :

- l'**en-tête** : unités, mode de coordonnées ;
- la **mise en marche de la broche**, et sa vitesse ;
- le **premier passage dans la matière** : à quelle profondeur, à quelle vitesse ;
- la **fin** : remontée de l'outil, arrêt de la broche.

Vérifiez enfin les coordonnées extrêmes : elles doivent rester dans la zone de travail une fois l'origine posée. Le programme ne doit contenir aucune commande que GRBL ne connaît pas (voir l'erreur `error:20` dans la page [GRBL 1.1](/docs/references/software/grbl-1-1/#erreurs-et-alarmes))." %}

## Critères de validation

À présenter à l'encadrant :

- [ ] Le G-code est produit par Kiri:Moto à partir du dessin de l'équipe.
- [ ] Le diamètre de fraise, la vitesse d'avance et la profondeur de passe sont justifiés dans le dépôt.
- [ ] L'en-tête, la mise en marche de la broche, le premier passage et la fin sont repérés dans le G-code.
- [ ] L'emplacement de l'origine est connu de toute l'équipe.
