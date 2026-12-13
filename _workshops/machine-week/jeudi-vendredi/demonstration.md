---
layout: documentation
hide_hero: true
component_toc: true
doc_header: true

title: Faire la démonstration
subtitle: "Vendredi matin, toute l'équipe : remettre la machine en route, présenter, exécuter"
description: Vendredi matin. Remettre la machine en état après la nuit, puis présenter le travail de l'équipe en public et exécuter la tâche en conditions réelles, critère de réussite mesuré.
author: Adrien Bracq

time: 2
difficulty: 2
todo: 70

prerequisites:
  - label: Le déroulé de la démonstration (étape 27)
    link: /workshops/machine-week/jeudi-vendredi/preparer-demonstration/
softwares:
  - label: UGS (Universal G-code Sender)
    link: /docs/references/software/ugs/
hardwares:
  - label: Fraiseuse VEVOR 3018 et l'outil de l'équipe
    link: /docs/references/machines/vevor-3018/
---

## Objectif

Dernière matinée. La démonstration montre ce que la machine sait faire ; le dépôt, complété ensuite (étape 29), montre comment l'équipe y est arrivée. Les deux comptent.

```mermaid!
flowchart LR
  A[Remettre la machine<br>en route] --> B[Démonstration<br>de chaque équipe] --> C[Finir<br>le dépôt] --> D[Ranger]
```

## Étapes

{% include step-tuto.html
  greyBackground=true
  title="Étape 1 : Remettre la machine en route"
  content="La machine a passé la nuit hors tension : elle a perdu son origine.

- Vérifiez que l'outil et ses câbles n'ont pas bougé.
- Reposez le zéro pièce.
- Lancez le programme une fois à vide, outil relevé.
- Installez à côté de la machine ce qui sera montré : la pièce en mousse, les versions de l'outil, le dépôt ouvert sur un écran." %}

{% include step-tuto.html
  greyBackground=true
  title="Étape 2 : Présenter"
  content="La démonstration est **publique** : les autres équipes y assistent, et elle est ouverte à toute personne intéressée. Chaque équipe commence par une **courte présentation orale**, selon le déroulé préparé jeudi : le besoin, l'outil, le programme, ce qui a été modifié, ce qui reste à améliorer." %}

{% include step-tuto.html
  greyBackground=true
  title="Étape 3 : Exécuter et mesurer"
  content="Lancez la tâche en conditions réelles, puis mesurez le résultat devant le public avec le critère de réussite du cahier des charges. Faites filmer l'exécution par un membre de l'équipe.

Si l'exécution échoue, expliquer ce qui s'est passé et pourquoi compte autant que la réussite. La vidéo de l'essai réussi jeudi prend alors le relais." %}

{% include step-tuto.html
  greyBackground=true
  title="Étape 4 : Écouter les autres équipes"
  content="Pendant les démonstrations des autres équipes, regardez et posez des questions : les cinq équipes ont résolu des problèmes voisins de façons différentes, et une idée vue ici peut nourrir le bilan." %}

## Critères de validation

À présenter à l'encadrant :

- [ ] La présentation orale a eu lieu, chaque membre a pris la parole.
- [ ] La tâche a été exécutée en public et le critère de réussite mesuré.
- [ ] La démonstration a été filmée.
