---
layout: documentation
hide_hero: true
component_toc: true
doc_header: true

title: Monter l'outil sur la machine
subtitle: "Jeudi matin, mécanique et électronique : l'outil fixé, l'actionneur branché"
description: Jeudi matin. Fixer l'outil sur l'axe Z, vérifier qu'il ne touche rien sur toute la course, débrancher la broche et brancher l'actionneur sur la sortie actionneur, puis faire vérifier le montage.
author: Adrien Bracq

time: 1
difficulty: 2
todo: 80

prerequisites:
  - label: L'outil fabriqué (étape 21)
    link: /workshops/machine-week/mercredi/fabriquer-outil/
  - label: La commande de l'outil préparée (étape 22)
    link: /workshops/machine-week/mercredi/commander-outil/
softwares:
  - label: UGS (Universal G-code Sender)
    link: /docs/references/software/ugs/
hardwares:
  - label: Fraiseuse VEVOR 3018
    link: /docs/references/machines/vevor-3018/
---

## Objectif

Trois heures, c'est court : l'équipe arrive avec le planning préparé mercredi et se met au travail dès le début de la séance. Le montage passe en premier, parce que tous les essais en dépendent. Pendant ce temps, le rôle G-code et logiciel prépare les petits programmes d'essai de l'étape 26.

Chaque essai de la matinée, réussi ou non, se note dans le dépôt : ce qui a été tenté, ce qui s'est passé, ce qui a été changé. Une vidéo de quelques secondes en dit souvent plus qu'un long paragraphe.

## Étapes

{% include step-tuto.html
  greyBackground=true
  title="Étape 1 : Fixer l'outil"
  content="Machine hors tension, retirez le porte-feutre et fixez l'outil sur l'axe Z. Si une pièce ne s'ajuste pas, retouchez-la ou refaites-la tout de suite : c'est le moment, pas vendredi." %}

{% include step-tuto.html
  greyBackground=true
  title="Étape 2 : Vérifier la course"
  content="Toujours hors tension, faites bouger l'axe Z à la main sur toute sa course, puis déplacez le plateau et le portique : l'outil ne doit toucher ni le plateau ni la structure. Vérifiez que les câbles et les tuyaux suivent les mouvements sans se tendre ni se coincer." %}

{% include step-tuto.html
  greyBackground=true
  title="Étape 3 : Brancher l'actionneur"
  content="Vérifiez que la **broche est débranchée**, puis branchez l'actionneur sur la **sortie actionneur**, jamais sur la carte de commande. Faites vérifier le montage et le branchement par l'encadrant avant de remettre sous tension." %}

## Critères de validation

À présenter à l'encadrant :

- [ ] L'outil est fixé sur l'axe Z et ne touche rien sur toute la course.
- [ ] La broche est débranchée, l'actionneur est sur la sortie actionneur.
- [ ] Le montage a été vérifié par l'encadrant.
