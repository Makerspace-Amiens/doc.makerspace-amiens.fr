---
layout: documentation
hide_hero: true
component_toc: true
doc_header: true

title: Esquisser l'outil et se répartir le travail
subtitle: "Toute l'équipe : comparer des idées à la main, puis s'organiser jusqu'à vendredi"
description: Mercredi matin. Comparer plusieurs idées d'outil par des croquis à main levée, retenir la plus réaliste, puis répartir le travail de l'après-midi et établir le planning jusqu'à la démonstration.
author: Adrien Bracq

time: 1
difficulty: 2
todo: 80

prerequisites:
  - label: Le cahier des charges (étape 19)
    link: /workshops/machine-week/mercredi/cahier-des-charges/
softwares:
  - label: Aucun logiciel requis
    link: ""
hardwares:
  - label: Papier, crayon, et le porte-feutre de mardi
    link: /workshops/machine-week/mardi/porte-feutre/
---

## Objectif

Avant de dessiner en 3D, quelques croquis à la main permettent de comparer plusieurs idées en quelques minutes, là où la CAO en demanderait une heure chacune. L'équipe retient ensuite une solution et s'organise : l'après-midi, trois tâches avancent **en parallèle** (outil, commande, programme), et elles doivent se rejoindre en fin de journée.

## Étapes

{% include step-tuto.html
  greyBackground=true
  title="Étape 1 : Esquisser plusieurs idées"
  content="Chacun esquisse au moins une idée d'outil. Pour chacune, vérifiez :

- comment l'outil se fixe sur l'axe Z : le porte-feutre de mardi a déjà résolu ce problème, et c'est un bon point de départ ;
- s'il tient dans la course en Z, outil relevé comme outil abaissé ;
- s'il a besoin d'être mis en marche et arrêté, et dans ce cas s'il fonctionne en 12 V ;
- combien de temps sa fabrication va prendre." %}

{% include step-tuto.html
  greyBackground=true
  title="Étape 2 : Retenir une solution"
  content="Comparez les idées au regard du cahier des charges et du temps disponible, puis retenez-en une. Photographiez les croquis, y compris ceux qui n'ont pas été retenus, et notez dans le dépôt pourquoi la solution choisie l'a emporté : c'est ce que la grille d'évaluation attend sous « choix de conception expliqués »." %}

{% include step-tuto.html
  greyBackground=true
  title="Étape 3 : Répartir le travail et planifier"
  content="Proposition de répartition pour l'après-midi, à adapter :

| Étape | Proposé à |
|---|---|
| 21. Dessiner et fabriquer l'outil | Mécanique et conception |
| 22. Préparer la commande de l'outil | Électronique |
| 23. Écrire le programme Python | G-code et logiciel |
| 24. Essayer le programme au feutre | Toute l'équipe |

Établissez ensuite le planning jusqu'à vendredi : ce qui doit être fini ce soir, ce qui se fera jeudi matin, et la liste du matériel à demander à l'encadrant (actionneur, tuyau, vis, matière)." %}

## Critères de validation

À présenter à l'encadrant :

- [ ] Les croquis et la solution retenue, avec ses raisons, sont dans le dépôt.
- [ ] Chacun sait ce qu'il fait cet après-midi.
- [ ] Le planning jusqu'à vendredi et la liste du matériel sont dans le dépôt.
