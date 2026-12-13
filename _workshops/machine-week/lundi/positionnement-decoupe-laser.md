---
layout: documentation
hide_hero: true
component_toc: true
doc_header: true

title: "Positionnement : découpe laser"
subtitle: Une équerre fixée sur un profilé 20-20, ajustée au kerf
description: Lundi matin, en binôme. Dessiner une équerre en deux pièces qui se fixe sur un profilé 20-20, la découper et la graver au laser en autonomie, ajuster la mortaise d'après le kerf mesuré, puis la visser sur le profilé.
author: Adrien Bracq

time: 1
difficulty: 1
todo: 80

prerequisites:
  - label: Formation sécurité découpe laser
    link: /workshops/certification-securite/modules/laser/
softwares:
  - label: OnShape (export DXF) ou Inkscape (SVG)
    link: /docs/references/software/inkscape/
  - label: Le logiciel de la découpeuse (xTool Creative Space, LaserBox)
    link: /docs/tutorials/production/laser-cut-xtool-p3/
hardwares:
  - label: Une découpeuse laser du MakerSpace
    link: /docs/references/machines/xtool-p3/
  - label: Un pied à coulisse
    link: /ressources/tools/general/simulateur-vernier/
  - label: Un tronçon de profilé 20-20, deux vis M5 × 8, rondelles et écrous marteau
    link: /docs/how-to-guides/fixer-sur-profile-alu/
---

## Objectif

L'outil conçu mercredi associera souvent pièces imprimées et pièces découpées, et il devra se fixer sur la machine. Or la fraiseuse est construite en **profilés aluminium 20-20 et 20-40** : c'est sur leurs rainures que viendront les supports de l'outil, du câblage ou d'une caméra.

La découpe laser est rapide, mais le faisceau vaporise une largeur de matière de part et d'autre du trait, appelée **kerf**. Une mortaise dessinée à l'épaisseur nominale du matériau sort donc trop large, et la pièce qui s'y emboîte prend du jeu.

Cet exercice vérifie que chaque binôme sait préparer un fichier, lancer une découpe en autonomie, **corriger un dessin à partir d'une mesure** et dessiner une pièce qui se fixe sur un profilé du premier coup.

## La pièce

![Plan de l'équerre : semelle 80 × 20 mm avec deux trous Ø 5,5 à 60 mm d'entraxe et une mortaise 40 × e ; plaque 46 × 40 mm avec un trou Ø 10, une zone de gravure et un tenon 40 × e](plan-equerre-profile.svg)

Une équerre en deux pièces :

- une **semelle** de 80 × 20 mm, vissée sur le profilé par deux vis M5. Ses trous de Ø 5,5 sont sur son axe, donc sur l'axe de la rainure, à 60 mm d'entraxe ; entre eux, une **mortaise** de 40 mm de long et de largeur **e**, l'épaisseur du matériau ;
- une **plaque** de 46 × 40 mm, avec un **tenon** de 40 × e qui s'emboîte dans la mortaise. Son trou de Ø 10 peut tenir un câble ou un tuyau ; elle porte en gravure les prénoms du binôme.

La plaque se loge entre les deux têtes de vis : c'est pour cela qu'elle ne mesure que 46 mm de large. La même pièce, redessinée mercredi, peut servir de support à l'outil ou au câblage.

## Étapes

{% include step-tuto.html
  greyBackground=true
  title="Étape 1 : Mesurer le matériau"
  content="Mesurez l'épaisseur du matériau fourni au **pied à coulisse**, en plusieurs points. L'épaisseur réelle s'écarte souvent de la valeur nominale de 0,1 à 0,2 mm. Cette mesure donne **e**.

Pour revoir la lecture du vernier : [simulateur de lecture au vernier](/ressources/tools/general/simulateur-vernier/)."
  image="/workshops/machine-week/mardi/mettre-en-service/pied-a-coulisse.jpg" %}

{% include step-tuto.html
  greyBackground=true
  title="Étape 2 : Dessiner les deux pièces"
  content="Dessinez la semelle et la plaque en 2D aux cotes du plan, avec **e** pour largeur de la mortaise et hauteur du tenon, et ajoutez le texte à graver.

- **OnShape** : esquisse exportée en DXF, avec **e** déclarée en variable pour l'ajustement de l'étape 5. Procédure : [OnShape : votre première pièce en laser](/docs/tutorials/software/onshape/onshape-premiere-piece-laser/).
- **Inkscape** : SVG en millimètres. Procédure : [Inkscape : porte-clef](/docs/tutorials/software/inkscape/inkscape-premiere-piece/).

Découpe (contours, trous et mortaise) et gravure (texte) sont deux opérations distinctes, en général deux couleurs de trait. Les trous de Ø 5,5 sont le diamètre de passage d'une vis M5 : le kerf les agrandit un peu, ce qui ne gêne pas."
  image="/docs/tutorials/software/onshape/onshape-premiere-piece-laser/opera_zzMVyB8RCh.png" %}

{% include step-tuto.html
  greyBackground=true
  title="Étape 3 : Découper en autonomie"
  content="Importez le fichier, réglez découpe et gravure pour le matériau, placez la semelle et la plaque, lancez sans assistance.

Procédures : [xTool P3](/docs/tutorials/production/laser-cut-xtool-p3/), [MakeBlock et LaserBox](/docs/tutorials/production/laser-cut-makeblock/). La machine reste surveillée pendant toute la découpe."
  image="/docs/tutorials/production/laser-cut-xtool-p3/zone-de-travail-avec-materiau.jpeg" %}

{% include step-tuto.html
  greyBackground=true
  title="Étape 4 : Assembler et mesurer"
  content="Emboîtez le tenon de la plaque dans la mortaise de la semelle. L'ajustement est correct si la plaque tient debout seule, sans colle, sans effort de montage et sans jeu perceptible.

Mesurez la largeur réelle de la mortaise et comparez-la à **e** : la différence est le kerf de cette machine, pour ce matériau et ces réglages."
  image="/docs/tutorials/production/laser-cut-xtool-p3/job-termine.jpeg" %}

{% include step-tuto.html
  greyBackground=true
  title="Étape 5 : Ajuster"
  content="Assemblage avec jeu : réduisez la largeur de la mortaise de la valeur du kerf. Assemblage serré ou qui fend le matériau : élargissez par pas de 0,05 mm. Redécoupez la semelle seule pour vérifier.

Notez la largeur retenue : c'est la valeur de référence pour les assemblages de mercredi." %}

{% include step-tuto.html
  greyBackground=true
  title="Étape 6 : Fixer l'équerre sur le profilé"
  content="Vissez la semelle sur le tronçon de profilé 20-20 avec deux vis M5 × 8, des rondelles et deux **écrous marteau**. Engagez les vis de quelques tours dans les écrous à travers la semelle, enfoncez les écrous dans la rainure, puis serrez : chaque écrou pivote d'un quart de tour et se bloque sous les ailes de la rainure.

L'équerre ne doit ni glisser ni pivoter. Si une vis tourne sans serrer ou s'arrête avant de serrer, la cause et la solution sont dans le guide : [Fixer une pièce sur un profilé aluminium 20-20](/docs/how-to-guides/fixer-sur-profile-alu/). Gardez une photo de l'équerre montée pour le dépôt."
  image="/docs/how-to-guides/fixer-sur-profile-alu/coupe-profile-ecrou-marteau.svg" %}

## Critères de validation

À présenter à l'encadrant :

- [ ] Le fichier 2D, avec la valeur de **e** et le kerf mesuré.
- [ ] Les deux pièces découpées et gravées par le binôme en autonomie.
- [ ] L'assemblage ajusté et la largeur de mortaise retenue.
- [ ] L'équerre fixée sur le profilé, sans jeu.

## Pour aller plus loin

- Découper une **réglette de calibration** : fentes de e − 0,2 à e + 0,2 mm par pas de 0,05 mm, réutilisable toute la semaine.
- Redessiner la semelle pour un profilé 20-40, fixée par deux vis côte à côte dans ses deux rainures, à 20 mm d'écart.
- Paramétrer le dessin pour qu'un changement de matériau ne demande que la mise à jour de **e** et du kerf.

---

Photo du pied à coulisse : [ArtMechanic](https://commons.wikimedia.org/wiki/File:Messschieber.jpg), CC BY-SA 3.0. Autres illustrations : tutoriels du MakerSpace.
{: .is-size-7 .has-text-grey }
