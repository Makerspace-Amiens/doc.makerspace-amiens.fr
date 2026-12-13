---
layout: documentation
hide_hero: true
component_toc: true
doc_header: true

title: Rédiger le cahier des charges
subtitle: "Toute l'équipe : ce que la machine doit faire, chiffres à l'appui"
description: Mercredi matin. Traduire le sujet choisi en un cahier des charges d'une page, qui fixe ce que la machine doit faire, avec quelle précision, et le critère de réussite mesuré pendant la démonstration.
author: Adrien Bracq

time: 1
difficulty: 2
todo: 80

prerequisites:
  - label: Le sujet choisi (étape 18)
    link: /workshops/machine-week/mercredi/choisir-son-sujet/
softwares:
  - label: Le dépôt de l'équipe
    link: ""
hardwares:
  - label: Aucune machine requise
    link: ""
---

## Objectif

Un sujet dit ce qu'il faut faire ; un cahier des charges dit **à quoi on saura que c'est fait**. Sans lui, l'équipe ne peut ni choisir entre deux solutions, ni savoir vendredi si elle a réussi. C'est aussi le document que l'outil et le programme devront respecter : ce qui est écrit ce matin guide tout le reste de la semaine.

Une page suffit, mais elle doit être **chiffrée** chaque fois que c'est possible : « précis » ne se mesure pas, « à 1 mm près » se mesure.

## Étapes

{% include step-tuto.html
  greyBackground=true
  title="Étape 1 : Répondre aux questions"
  content="Le cahier des charges répond, dans le dépôt, à ces questions :

- que doit faire la machine, exactement ?
- à combien d'endroits, et comment ces endroits sont-ils disposés ?
- avec quelle précision ?
- dans quel ordre, avec quelles pauses ?
- en combien de temps ?
- à quoi verra-t-on, vendredi, que le résultat est atteint ?" %}

{% include step-tuto.html
  greyBackground=true
  title="Étape 2 : Fixer le critère de réussite"
  content="La dernière question est la plus importante : elle fixe le **critère de réussite** de la démonstration. Il doit pouvoir se mesurer devant le public, par exemple : « 9 jetons sur 9 déposés dans leur case », « les points du dessin à moins de 1 mm de leur position », « la hauteur de 20 points mesurée à 0,5 mm près ».

Prévoyez comment il sera mesuré : avec quel instrument, combien de fois." %}

{% include step-tuto.html
  greyBackground=true
  title="Étape 3 : Confronter aux limites de la machine"
  content="Vérifiez que le cahier des charges est compatible avec [la machine et ses limites](/workshops/machine-week/syllabus/#la-machine-et-ses-limites) : 40 mm de course en Z, une surface de 30 × 18 cm, aucune fin de course, une seule sortie pour commander l'outil, en 12 V. Une exigence incompatible se corrige maintenant, pas jeudi." %}

## Critères de validation

À présenter à l'encadrant :

- [ ] Le cahier des charges est dans le dépôt, chiffré.
- [ ] Le critère de réussite est mesurable, et la façon de le mesurer est prévue.
- [ ] Les exigences sont compatibles avec les limites de la machine.
