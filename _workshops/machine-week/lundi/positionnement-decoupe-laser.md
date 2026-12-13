---
layout: documentation
hide_hero: true
component_toc: true
doc_header: true

title: "Positionnement : découpe laser"
subtitle: Un assemblage à mi-bois, ajusté au kerf de la machine
description: Lundi matin, en binôme. Dessiner une plaque à fente dimensionnée sur l'épaisseur réelle du matériau, la découper et la graver au laser en autonomie, puis ajuster la fente d'après le kerf mesuré.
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
---

## Objectif

L'outil conçu mercredi associera souvent pièces imprimées et pièces découpées. La découpe laser est rapide, mais le faisceau vaporise une largeur de matière de part et d'autre du trait, appelée **kerf**. Une fente dessinée à l'épaisseur nominale du matériau sort donc trop large.

Cet exercice vérifie que chaque binôme sait préparer un fichier, lancer une découpe en autonomie et **corriger un dessin à partir d'une mesure**.

## La pièce

![Plan de la plaque : 80 × 50 mm, fente centrée de largeur e et de profondeur 25 mm, zone de gravure](plan-croix.svg)

Plaque de **80 × 50 mm** avec une fente centrée de **25 mm** de profondeur, de largeur **e** égale à l'épaisseur du matériau. Deux exemplaires, l'un retourné, s'assemblent à mi-bois en croix. Une des plaques porte en gravure les noms du binôme.

## Étapes

{% include step-tuto.html
  greyBackground=true
  title="Étape 1 : Mesurer le matériau"
  content="Mesurez l'épaisseur du matériau fourni au **pied à coulisse**, en plusieurs points. L'épaisseur réelle s'écarte souvent de la valeur nominale de 0,1 à 0,2 mm. Cette mesure donne **e**.

Pour revoir la lecture du vernier : [simulateur de lecture au vernier](/ressources/tools/general/simulateur-vernier/)."
  image="/workshops/machine-week/jours/mardi/pied-a-coulisse.jpg" %}

{% include step-tuto.html
  greyBackground=true
  title="Étape 2 : Dessiner la plaque"
  content="Dessinez la plaque en 2D aux cotes du plan, avec **e** pour largeur de fente, et ajoutez le texte à graver.

- **OnShape** : esquisse exportée en DXF, avec **e** déclarée en variable pour l'ajustement de l'étape 5. Procédure : [OnShape : votre première pièce en laser](/docs/tutorials/software/onshape/onshape-premiere-piece-laser/).
- **Inkscape** : SVG en millimètres. Procédure : [Inkscape : porte-clef](/docs/tutorials/software/inkscape/inkscape-premiere-piece/).

Découpe (contour et fente) et gravure (texte) sont deux opérations distinctes, en général deux couleurs de trait."
  image="/docs/tutorials/software/onshape/onshape-premiere-piece-laser/opera_zzMVyB8RCh.png" %}

{% include step-tuto.html
  greyBackground=true
  title="Étape 3 : Découper en autonomie"
  content="Importez le fichier, réglez découpe et gravure pour le matériau, placez **deux exemplaires**, lancez sans assistance.

Procédures : [xTool P3](/docs/tutorials/production/laser-cut-xtool-p3/), [MakeBlock et LaserBox](/docs/tutorials/production/laser-cut-makeblock/). La machine reste surveillée pendant toute la découpe."
  image="/docs/tutorials/production/laser-cut-xtool-p3/zone-de-travail-avec-materiau.jpeg" %}

{% include step-tuto.html
  greyBackground=true
  title="Étape 4 : Assembler et mesurer"
  content="Assemblez les deux plaques. L'ajustement est correct si l'assemblage tient seul, sans colle, sans effort de montage et sans jeu perceptible.

Mesurez la largeur réelle de la fente et comparez-la à **e** : la différence est le kerf de cette machine, pour ce matériau et ces réglages."
  image="/docs/tutorials/production/laser-cut-xtool-p3/job-termine.jpeg" %}

{% include step-tuto.html
  greyBackground=true
  title="Étape 5 : Ajuster"
  content="Assemblage avec jeu : réduisez la largeur de fente de la valeur du kerf. Assemblage serré ou qui fend le matériau : élargissez par pas de 0,05 mm. Redécoupez une seule plaque pour vérifier.

Notez la largeur retenue : c'est la valeur de référence pour les assemblages de mercredi. Gardez une photo de l'assemblage pour le dépôt." %}

## Critères de validation

À présenter à l'encadrant :

- [ ] Le fichier 2D, avec la valeur de **e** et le kerf mesuré.
- [ ] Les plaques découpées et gravées par le binôme en autonomie.
- [ ] L'assemblage ajusté et la largeur de fente retenue.

## Pour aller plus loin

- Découper une **réglette de calibration** : fentes de e − 0,2 à e + 0,2 mm par pas de 0,05 mm, réutilisable toute la semaine.
- Paramétrer le dessin pour qu'un changement de matériau ne demande que la mise à jour de **e** et du kerf.

---

Photo du pied à coulisse : [ArtMechanic](https://commons.wikimedia.org/wiki/File:Messschieber.jpg), CC BY-SA 3.0. Autres illustrations : tutoriels du MakerSpace.
{: .is-size-7 .has-text-grey }
