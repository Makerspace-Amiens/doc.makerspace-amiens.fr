---
layout: documentation
hide_hero: true
component_toc: true
doc_header: true

title: Essayer le programme au feutre
subtitle: "Toute l'équipe : vérifier positions, espacement et ordre sans rien risquer"
description: Mercredi en fin de journée, toute l'équipe autour de la machine. Faire tracer au feutre un point à chaque endroit où l'outil agira, pour valider le programme avant que l'outil soit prêt.
author: Adrien Bracq

time: 1
difficulty: 1
todo: 80

prerequisites:
  - label: Le programme Python (étape 23)
    link: /workshops/machine-week/mercredi/programme-python/
  - label: Le porte-feutre de mardi (étape 12)
    link: /workshops/machine-week/mardi/porte-feutre/
softwares:
  - label: UGS (Universal G-code Sender)
    link: /docs/references/software/ugs/
hardwares:
  - label: Fraiseuse VEVOR 3018, une feuille de papier
    link: /docs/references/machines/vevor-3018/
---

## Objectif

L'outil n'est pas encore prêt, mais le programme peut déjà être essayé avec le porte-feutre de mardi : la machine dessine un point à chaque endroit où l'outil agira. Ce dessin montre si les positions, l'espacement et l'ordre sont les bons, sans rien risquer. Jeudi matin, il ne restera plus qu'à monter l'outil.

Les trois tâches de l'après-midi se rejoignent ici, et **toute l'équipe** se retrouve autour de la machine.

## Étapes

{% include step-tuto.html
  greyBackground=true
  title="Étape 1 : Produire une version pour le feutre"
  content="Générez le G-code sans commande d'actionneur (`AVEC_OUTIL = False` dans le point de départ) et avec une descente adaptée au feutre, par exemple `Z_BAS = -0.5`. Le reste du programme ne change pas : c'est bien lui qui est essayé." %}

{% include step-tuto.html
  greyBackground=true
  title="Étape 2 : Tracer"
  content="Broche débranchée, porte-feutre monté, feuille scotchée : posez le zéro pièce comme mardi, faites un essai à vide, puis lancez le tracé." %}

{% include step-tuto.html
  greyBackground=true
  title="Étape 3 : Contrôler et corriger"
  content="Comparez la feuille au cahier des charges : nombre de points, positions mesurées au pied à coulisse, ordre de parcours. Corrigez le programme si besoin, relancez, et gardez une photo de chaque tracé pour le dépôt." %}

## Critères de validation

À présenter à l'encadrant :

- [ ] Le tracé au feutre correspond au cahier des charges : nombre de points, positions et ordre.
- [ ] La photo du tracé est dans le dépôt.

## Avant de partir

- [ ] Le cahier des charges est dans le dépôt, avec le critère de réussite de la démonstration.
- [ ] L'outil est dessiné et sa fabrication est lancée.
- [ ] L'actionneur, s'il y en a un, est choisi : 12 V, courant mesuré, diode en place.
- [ ] Le programme produit un G-code complet, relu et essayé au feutre.
- [ ] Le planning de jeudi matin est prêt : qui fait quoi dès l'arrivée.
- [ ] Le journal de bord de l'équipe est à jour.
