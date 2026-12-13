---
layout: documentation
hide_hero: true
component_toc: true
doc_header: true

title: Essayer étape par étape
subtitle: "Jeudi matin, toute l'équipe : de l'outil seul à la tâche complète"
description: Jeudi matin. Valider l'outil seul, puis un seul point, puis le programme à vide, avant de lancer la tâche complète, en ne changeant qu'une chose à la fois quand un essai échoue.
author: Adrien Bracq

time: 2
difficulty: 2
todo: 80

prerequisites:
  - label: L'outil monté (étape 25)
    link: /workshops/machine-week/jeudi-vendredi/monter-outil/
  - label: Le programme essayé au feutre (étape 24)
    link: /workshops/machine-week/mercredi/essayer-au-feutre/
softwares:
  - label: UGS (Universal G-code Sender)
    link: /docs/references/software/ugs/
hardwares:
  - label: Fraiseuse VEVOR 3018 et l'outil de l'équipe
    link: /docs/references/machines/vevor-3018/
---

## Objectif

Lancer directement la tâche complète expose à ne pas savoir ce qui a échoué : la mécanique, l'actionneur, le programme ou le zéro pièce ? Mieux vaut avancer par étapes, et ne passer à la suivante que lorsque la précédente est validée. À midi, la tâche doit avoir été exécutée **au moins une fois de bout en bout**.

```mermaid!
flowchart LR
  A[1. L'outil seul] -- validé --> B[2. Un seul point]
  B -- validé --> C[3. Le programme à vide]
  C -- validé --> D[4. La tâche complète]
  A -. échec .-> X[Chercher la cause,<br>changer une seule chose]
  B -. échec .-> X
  C -. échec .-> X
  D -. échec .-> X
  X -.-> A
```

## Étapes

{% include step-tuto.html
  greyBackground=true
  title="Étape 1 : L'outil seul"
  content="Depuis la console d'UGS, envoyez `M3 S1000` puis `M5` : l'outil se met-il en marche et s'arrête-t-il comme prévu ? Un outil passif n'est pas concerné par cette étape." %}

{% include step-tuto.html
  greyBackground=true
  title="Étape 2 : Un seul point"
  content="Posez le zéro pièce, puis faites agir l'outil à un seul endroit, avec quelques lignes de G-code envoyées à la main. Réglez la profondeur de descente et la durée d'action jusqu'à obtenir le résultat attendu, et reportez ces valeurs dans le programme Python." %}

{% include step-tuto.html
  greyBackground=true
  title="Étape 3 : Le programme à vide"
  content="Lancez le G-code produit par le programme avec le zéro en Z posé quelques centimètres au-dessus de la pièce : l'outil parcourt la tâche dans l'air. Les déplacements, l'ordre et les pauses sont-ils ceux attendus ?" %}

{% include step-tuto.html
  greyBackground=true
  title="Étape 4 : La tâche complète"
  content="Seulement à ce stade, reposez le zéro en Z sur la pièce et lancez la tâche en conditions réelles. **Filmez-la** : si l'exécution échoue vendredi devant le public, cette vidéo prendra le relais.

Mesurez ensuite le résultat avec le critère de réussite du cahier des charges, comme il le sera vendredi." %}

{% include message.html title="Quand un essai échoue" message="Chercher la cause avant de corriger : le problème vient-il de la mécanique, de l'actionneur, du programme ou du zéro pièce ? Puis changer **une seule chose à la fois**, sinon il devient impossible de savoir ce qui a réglé le problème. Chaque correction du G-code se fait dans le programme Python, pas à la main." status="is-info" icon="fas fa-lightbulb" %}

## Critères de validation

À présenter à l'encadrant :

- [ ] La tâche a été exécutée au moins une fois de bout en bout, vidéo à l'appui.
- [ ] Le résultat a été mesuré avec le critère de réussite du cahier des charges.
- [ ] Les essais sont notés dans le dépôt, ratés compris, avec ce qui a été changé.
