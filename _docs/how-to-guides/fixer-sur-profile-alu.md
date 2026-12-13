---
layout: documentation
hide_hero: true
image: coupe-profile-ecrou-marteau.svg
component_toc: true
doc_header: true
type: how-to

title: Fixer une pièce sur un profilé aluminium 20-20
subtitle: Vis M5 et écrous marteau, sans démonter la machine
description: Dessiner les trous d'une pièce imprimée ou découpée au laser, choisir la vis et poser des écrous marteau pour la fixer sur un profilé 20-20 ou 20-40.
author: Adrien Bracq

time: 1
difficulty: 2
todo: 80

prerequisites:
  - label: Un pied à coulisse et savoir le lire
    link: /ressources/tools/general/simulateur-vernier/
softwares:
  - label: Le logiciel de CAO ou de dessin 2D de la pièce
    link: ""
hardwares:
  - label: Vis M5, rondelles et écrous marteau M5 pour rainure de 6 mm
    link: /docs/how-to-guides/fasteners-guide/
  - label: Une clé Allen adaptée à la tête de vis
    link: ""
---

## Contexte

Beaucoup de machines du MakerSpace, dont la fraiseuse [VEVOR 3018](/docs/references/machines/vevor-3018/), ont un châssis en **profilés aluminium** de 20 × 20 mm ou 20 × 40 mm. Leurs rainures permettent d'y fixer une pièce (support, guide de câble, outil) sans percer ni démonter quoi que ce soit : une vis traverse la pièce et se visse dans un écrou glissé dans la rainure.

Ce guide donne les règles pour dessiner une pièce qui se fixe du premier coup.

![Coupe d'un profilé 20-20 : pièce découpée, vis M5 et rondelle, écrou marteau plaqué sous les ailes de la rainure](coupe-profile-ecrou-marteau.svg)

## Prérequis

- Le profilé sur lequel la pièce sera fixée, accessible.
- Des vis M5 de plusieurs longueurs, des rondelles et des écrous marteau M5.
- Le fichier de la pièce, encore modifiable.

## Procédure

### 1. Identifier le profilé

Mesurer au pied à coulisse la section du profilé et la largeur de l'ouverture de la rainure.

- Un **20-20** a une rainure par face, centrée, donc à **10 mm** du bord.
- Un **20-40** a deux rainures sur ses grandes faces, à **20 mm** d'écart, et une seule sur ses petites faces.
- Ce guide vaut pour une ouverture de rainure de **6 mm**, la plus courante sur les profilés 20-20, qui reçoit de la visserie M5. Une ouverture de 5 mm demande de la visserie M4 et des écrous adaptés.

### 2. Dessiner les trous

- Percer des trous de **Ø 5,5 mm**, le diamètre de passage normal d'une vis M5 : la vis passe sans forcer, et il reste assez de jeu pour aligner la pièce.
- Placer les trous **sur l'axe de la rainure** : à 10 mm du bord de la pièce si ce bord est aligné sur celui du profilé.
- Prévoir **deux vis** au moins. Une seule vis laisse la pièce pivoter autour d'elle dès qu'un effort s'exerce.
- L'écrou coulisse dans la rainure : la position de la pièce **le long** du profilé se règle au montage. Des trous oblongs ne sont utiles que si la pièce doit aussi se régler dans une autre direction.
- Garder autour de chaque trou la place de la tête de vis et de la clé : une tête de vis M5 à six pans creux mesure 8,5 mm de diamètre, une rondelle environ 10 mm.

### 3. Choisir la vis

La vis doit traverser la pièce, prendre dans tout l'écrou, mais **ne jamais toucher le fond de la rainure** : en butée, elle s'arrête avant de serrer et la pièce reste libre.

- Longueur de départ : épaisseur de la pièce + 5 mm, arrondie à la longueur standard inférieure (par exemple M5 × 8 pour une pièce de 3 mm).
- Vérifier sur le profilé réel : la vis serrée, l'extrémité ne doit pas dépasser le dessous de l'écrou de plus d'un ou deux millimètres.
- Sur du bois, du MDF ou de l'acrylique découpés au laser, mettre une **rondelle** sous la tête : elle répartit l'effort et évite que la tête ne s'enfonce ou que l'acrylique ne fende.

### 4. Poser les écrous marteau

L'écrou marteau s'introduit **par la face** du profilé, sans avoir à le glisser depuis une extrémité : c'est ce qui permet de fixer une pièce sur une machine déjà assemblée.

1. Engager chaque vis de deux ou trois tours dans son écrou, à travers la pièce.
2. Présenter la pièce, écrous dans la longueur de la rainure, et les enfoncer dans l'ouverture.
3. Serrer : l'écrou pivote d'un quart de tour et vient se plaquer sous les ailes de la rainure.
4. Avant le serrage final, ajuster la position de la pièce le long du profilé.
5. Serrer modérément, à la main : une clé Allen tenue par le petit côté suffit.

### 5. Vérifier

- La pièce ne glisse pas et ne pivote pas quand on la sollicite à la main.
- Sur une machine, déplacer chaque axe sur toute sa course à vitesse lente : rien ne doit toucher la pièce ni les têtes de vis.

## Résolution de problèmes

| Symptôme | Cause probable | Solution |
|---|---|---|
| La vis tourne sans serrer | L'écrou n'a pas pivoté, il tourne avec la vis | Desserrer, tirer la pièce vers soi pour plaquer l'écrou sous les ailes, resserrer |
| La vis s'arrête avant de serrer | Vis trop longue, en butée au fond de la rainure | Prendre une vis plus courte de 2 mm |
| L'écrou ne rentre pas dans la rainure | Écrou prévu pour une autre rainure, ou mal orienté | Vérifier la largeur de la rainure ; présenter l'écrou dans le sens de la rainure |
| Les vis ne tombent pas en face de la rainure | Trous mal placés par rapport au bord | Reprendre le dessin : axe des trous à 10 mm du bord du profilé |
| La tête de vis s'enfonce dans la pièce | Pas de rondelle, ou serrage excessif | Ajouter une rondelle, serrer moins fort |
| La pièce pivote malgré le serrage | Une seule vis | Ajouter une seconde vis sur le même axe |
