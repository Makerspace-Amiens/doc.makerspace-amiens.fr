---
layout: documentation
hide_hero: true
component_toc: true
doc_header: true

title: Préparer la commande de l'outil
subtitle: "Proposé au rôle électronique : un actionneur 12 V commandé par M3 et M5"
description: Mercredi après-midi. Choisir l'actionneur de l'outil, vérifier sa tension, mesurer son courant, souder sa diode de roue libre et le préparer pour la sortie actionneur de la machine.
author: Adrien Bracq

time: 2
difficulty: 2
todo: 70

prerequisites:
  - label: La solution retenue (étape 20)
    link: /workshops/machine-week/mercredi/esquisser-outil/
  - label: La diode de roue libre (concept)
    link: /workshops/microcontroleur/concepts/gpio-monde-numerique/
softwares:
  - label: Aucun logiciel requis
    link: ""
hardwares:
  - label: L'actionneur, une alimentation de laboratoire 12 V, un multimètre
    link: ""
  - label: Une diode 1N4007 et le poste de soudure
    link: /docs/tutorials/electronics/souder-connecteur-xt60/
---

## Objectif

Si l'outil doit être mis en marche puis arrêté (pompe, pompe à vide avec ventouse, petit moteur, électroaimant), il se commande depuis le G-code par la **sortie actionneur** de la machine. Cette sortie est préparée à l'avance par l'encadrant sur chaque fraiseuse : un connecteur qui délivre du **12 V** quand le G-code envoie `M3 S1000`, et plus rien après `M5`.

```mermaid!
flowchart LR
  A[G-code<br>M3 / M5] --> B[Carte de la machine]
  B -- signal --> C[Sortie actionneur<br>12 V, préparée<br>par l'encadrant]
  C --> D[Outil de l'équipe<br>pompe, moteur,<br>électroaimant...]
```

Un outil passif (une pointe, un tampon, un feutre) n'a besoin d'aucune commande : c'est la descente en Z qui fait le travail. Pour le sujet [Mesurer une surface](/workshops/machine-week/sujets/#mesurer-une-surface), le micro-interrupteur se branche sur l'**entrée de mesure**, préparée elle aussi par l'encadrant, et n'a besoin d'aucune alimentation. Dans ces deux cas, cette étape se réduit à l'étape 4.

Cette étape se mène **en parallèle** des étapes 21 et 23.

{% include message.html title="Uniquement sur la sortie actionneur" message="Rien ne se branche directement sur la carte de commande : un mauvais branchement la détruit, et la machine est alors perdue pour la semaine. Brancher et débrancher l'outil machine hors tension, et faire vérifier la diode et le courant par l'encadrant avant le premier essai." status="is-danger" icon="fas fa-bolt" %}

## Étapes

{% include step-tuto.html
  greyBackground=true
  title="Étape 1 : Vérifier la tension et mesurer le courant"
  content="L'actionneur doit fonctionner en **12 V**. Branchez-le sur une alimentation de laboratoire réglée à 12 V, avec le multimètre **en série** en position ampèremètre, et mesurez le courant consommé en fonctionnement. Pour une pompe, mesurez-le aussi tuyau bouché ou ventouse plaquée : c'est là qu'elle force le plus.

Comparez au courant maximal de la sortie actionneur, donné par l'encadrant. Notez les deux valeurs dans le dépôt."
  image="/workshops/machine-week/mercredi/commander-outil/multimetre-breadboard.jpg" %}

{% include step-tuto.html
  greyBackground=true
  title="Étape 2 : Souder la diode de roue libre"
  content="Un moteur ou une bobine (pompe, moteur, électroaimant) produit à l'arrêt une pointe de tension qui peut détruire le transistor de la sortie. Une **diode** soudée à ses bornes, **cathode côté +** (côté de la bague), laisse ce courant s'éteindre dans la bobine. Le [concept de la diode de roue libre](/workshops/microcontroleur/concepts/gpio-monde-numerique/) explique pourquoi.

Une 1N4007 convient. Vérifiez son sens avant de souder : montée à l'envers, elle met l'alimentation en court-circuit." %}

{% include step-tuto.html
  greyBackground=true
  title="Étape 3 : Prévoir la commande dans le G-code"
  content="La sortie est soit en marche, soit à l'arrêt :

- mise en marche par `M3 S1000`, arrêt par `M5` ;
- pour doser (une durée d'aspiration, une quantité), jouez sur la durée de la pause `G4 P…` (en secondes), pas sur la valeur de `S` ;
- la broche de la fraiseuse obéit elle aussi à `M3` et `M5` : elle reste **débranchée** tant que l'outil de l'équipe est monté.

Transmettez ces commandes et les durées mesurées au rôle G-code et logiciel, pour le programme." %}

{% include step-tuto.html
  greyBackground=true
  title="Étape 4 : Préparer le câblage"
  content="Prévoyez des fils assez longs pour suivre l'outil sur toute la course des axes, sans tirer ni frotter, et attachés le long du portique. Avec la pompe à vide d'une ventouse, attention : à l'arrêt, le vide peut tenir dans le tuyau et l'objet ne tombe pas. Prévoyez une petite fuite (un trou fin dans le support de la ventouse) et vérifiez au premier essai que l'objet se lâche bien." %}

## Critères de validation

À présenter à l'encadrant :

- [ ] L'actionneur fonctionne en 12 V, et son courant est mesuré et compatible avec la sortie.
- [ ] La diode de roue libre est soudée dans le bon sens.
- [ ] Les commandes `M3`, `M5` et `G4` et leurs durées sont transmises pour le programme.

---

Photo : multimètre sur une plaque d'essai, [Zeroping](https://commons.wikimedia.org/wiki/File:Multimeter_probes_on_breadboard.jpg), CC BY 4.0.
{: .is-size-7 .has-text-grey }
