---
layout: documentation
hide_hero: true
component_toc: true
doc_header: true

title: "Positionnement : CAO et impression 3D"
subtitle: Une équerre à nervure, du modèle 3D à la pièce contrôlée
description: Lundi matin, en binôme. Modéliser une équerre à nervure d'après son plan coté, choisir son orientation d'impression, l'imprimer en autonomie, puis contrôler ses cotes au pied à coulisse.
author: Adrien Bracq

time: 1
difficulty: 1
todo: 80

prerequisites:
  - label: Formation sécurité impression 3D
    link: /workshops/certification-securite/modules/impression-3d-fdm/
softwares:
  - label: Un logiciel de CAO au choix (OnShape, Fusion, FreeCAD...)
    link: /docs/references/software/onshape/
  - label: OrcaSlicer ou le slicer de l'imprimante
    link: /docs/tutorials/production/imprimer-une-piece/
hardwares:
  - label: Une imprimante 3D du MakerSpace
    link: ""
  - label: Un pied à coulisse
    link: /ressources/tools/general/simulateur-vernier/
---

## Objectif

Mardi, vous fixerez un feutre sur la fraiseuse ; mercredi, l'outil de votre projet. Dans les deux cas, il faudra concevoir une pièce, la fabriquer et vérifier qu'elle a les bonnes dimensions, le tout en quelques heures. Cet exercice fait le point sur ces savoir-faire dès le premier matin. Il n'est pas noté : il permet à l'encadrant de connaître le niveau de chacun et de composer des équipes équilibrées l'après-midi.

La pièce choisie est une **équerre à nervure**. Ses deux ailes perpendiculaires, sa nervure de renfort et ses perçages dans deux directions en font une pièce qu'aucune découpe à plat ne produirait d'un seul tenant : c'est le domaine de l'impression 3D.

{% include message.html title="Organisation" message="L'impression dure une vingtaine de minutes. Lancez-la, puis avancez sur [Positionnement : découpe laser](/workshops/machine-week/lundi/positionnement-decoupe-laser/?project=machine-week) ; vous reviendrez contrôler l'équerre une fois l'impression terminée." status="is-info" icon="fas fa-stopwatch" %}

## La pièce

![Plan coté de l'équerre à nervure : vue de face, vue de gauche, vue de dessus et perspective](plan-equerre.svg)

- **Semelle** : 30 × 25 mm, épaisseur 3 mm, percée de deux trous Ø 4,5 mm lamés Ø 8 mm sur 1,5 mm.
- **Aile verticale** : 30 × 25 mm, épaisseur 3 mm, percée de deux trous Ø 4,5 mm.
- **Nervure** centrale : épaisseur 3 mm, côtés de 15 mm.
- Trous à 8 mm des bords latéraux et à 15 mm de l'arrière (semelle) ou du dessous (aile).

## Étapes

{% include step-tuto.html
  greyBackground=true
  title="Étape 1 : Modéliser"
  content="Modélisez l'équerre avec le logiciel de CAO de votre choix, **aux cotes du plan**.

Commencez par le profil en L de la vue de gauche, extrudé sur 30 mm, puis ajoutez la nervure, les trous et les lamages. Chaque esquisse doit être **entièrement contrainte** (dans OnShape, toutes ses entités passent en noir) : modifier une cote doit suffire à mettre la pièce à jour.

Si vous débutez en CAO, suivez d'abord [OnShape : votre première pièce](/docs/tutorials/software/onshape/onshape-premiere-piece/) et prévenez l'encadrant."
  image="/docs/tutorials/software/onshape/onshape-premiere-piece/2022-09-07-14-37-21.png" %}

{% include step-tuto.html
  greyBackground=true
  title="Étape 2 : Choisir l'orientation et trancher"
  content="Exportez la pièce en **STL** ou **3MF** et ouvrez-la dans le slicer.

Avant de trancher, choisissez l'orientation de la pièce sur le plateau. Plusieurs sont possibles : posée sur la semelle, sur l'aile, ou couchée sur le flanc. Pour chacune, demandez-vous s'il faudra des supports, dans quel sens seront les couches, et donc où la pièce sera la plus fragile. Retenez celle qui se passe de supports et justifiez votre choix.

Tranchez ensuite avec les réglages par défaut (PLA, couches de 0,2 mm) et relevez la durée estimée.

Procédure détaillée : [Impression 3D avec OrcaSlicer](/docs/tutorials/production/imprimer-une-piece/)."
  image="/docs/tutorials/production/imprimer-une-piece/Sliced_Benchy.png" %}

{% include step-tuto.html
  greyBackground=true
  title="Étape 3 : Imprimer en autonomie"
  content="Lancez l'impression vous-mêmes : vérifiez la propreté du plateau et la bobine chargée, puis restez devant la machine le temps de la première couche. C'est elle qui décide de la réussite de l'impression."
  image="/docs/tutorials/production/imprimer-une-piece/bambu-a1-mini-07.jpg" %}

{% include step-tuto.html
  greyBackground=true
  title="Étape 4 : Contrôler la pièce"
  content="Une fois la pièce refroidie, relevez ses cotes au **pied à coulisse**. Pour revoir la lecture du vernier, utilisez le [simulateur de lecture au vernier](/ressources/tools/general/simulateur-vernier/) ; pour les bons gestes de mesure, lisez [Précision, justesse et bonnes pratiques de mesure](/docs/concepts/precision-justesse-mesure/).

| Cote | Nominale (mm) | Mesurée (mm) | Écart (mm) |
|---|---|---|---|
| Largeur | 30 | | |
| Profondeur de la semelle | 25 | | |
| Hauteur de l'aile | 25 | | |
| Épaisseur de la semelle | 3 | | |
| Ø d'un trou de la semelle | 4,5 | | |
| Ø d'un trou de l'aile | 4,5 | | |

Comparez les deux trous : ont-ils le même diamètre ? Si ce n'est pas le cas, l'orientation choisie à l'étape 2 l'explique sans doute. Gardez le tableau et une photo de l'équerre : ils rejoindront le dépôt de votre équipe cet après-midi."
  image="/workshops/machine-week/mardi/mettre-en-service/pied-a-coulisse.jpg" %}

## Critères de validation

À présenter à l'encadrant :

- [ ] Le modèle 3D, avec des esquisses entièrement contraintes.
- [ ] L'orientation d'impression retenue, et pourquoi.
- [ ] L'équerre imprimée par le binôme, sans aide.
- [ ] Le relevé des cotes et votre analyse des écarts.

## Pour aller plus loin

- Corrigez dans le modèle le diamètre des trous pour obtenir 4,5 mm réels, réimprimez et vérifiez. Les [règles de conception pour l'impression 3D](/docs/how-to-guides/3d-printing-design-rules/) donnent les jeux usuels.
- Paramétrez la pièce (épaisseur, diamètre des trous, entraxe) à l'aide de variables.
- Vissez l'équerre sur une plaque avec deux vis M4 : les têtes doivent disparaître dans les lamages.

Mesurer l'écart entre la cote demandée et la cote obtenue, puis le corriger : vous ferez exactement la même chose mardi avec les axes de la fraiseuse.

---

Photo du pied à coulisse : [ArtMechanic](https://commons.wikimedia.org/wiki/File:Messschieber.jpg), CC BY-SA 3.0. Autres illustrations : tutoriels du MakerSpace.
{: .is-size-7 .has-text-grey }
