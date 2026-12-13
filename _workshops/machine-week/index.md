---
title: Machine Week
layout: project-home
permalink: /workshops/machine-week/
type: workshop
kind: project
image: /workshops/machine-week/hero.jpg
project_slug: machine-week
project_image: /workshops/machine-week/hero.jpg
project_tags:
  - CNC
  - G-code
description: "Une semaine pour prendre en main une fraiseuse CNC, fraiser une pièce, puis la détourner vers une autre application."
subtitle: Maîtriser une machine, puis la détourner

special_sections:
  - label: L'atelier
    icon: fas fa-compass
    desc: "Le déroulé de la semaine, les sujets proposés et ce sur quoi les équipes sont évaluées."
    items:
      - /workshops/machine-week/syllabus/
      - /workshops/machine-week/sujets/
      - /workshops/machine-week/evaluation/
  - label: "Lundi : faire le point"
    icon: fas fa-calendar-day
    desc: "Positionnement en CAO, impression 3D et découpe laser le matin ; équipes, dépôt et audit de la machine l'après-midi."
    items:
      - /workshops/machine-week/slides/lundi/
      - /workshops/machine-week/lundi/positionnement-impression-3d/
      - /workshops/machine-week/lundi/positionnement-decoupe-laser/
      - /workshops/machine-week/lundi/equipe-et-roles/
      - /workshops/methodologie-de-projet/tutorials/creer-repo-template/
      - /workshops/methodologie-de-projet/tutorials/publier-son-site/
      - /workshops/methodologie-de-projet/tutorials/syntaxe-markdown/
      - /docs/tutorials/software/vscode-platformio/installation-vscode/
      - /workshops/methodologie-de-projet/tutorials/git-github-desktop-vscode/
      - /workshops/methodologie-de-projet/tutorials/journal-de-bord/
      - /workshops/machine-week/lundi/auditer-la-machine/
  - label: La suite de la semaine
    icon: fas fa-calendar-alt
    desc: "Les feuilles de route de mardi à vendredi, en cours de découpage en slides et activités comme lundi."
    items:
      - /workshops/machine-week/jours/mardi/
      - /workshops/machine-week/jours/mercredi/
      - /workshops/machine-week/jours/jeudi/
      - /workshops/machine-week/jours/vendredi/

tutorials:
  - /workshops/machine-week/lundi/positionnement-impression-3d/
  - /workshops/machine-week/lundi/positionnement-decoupe-laser/
  - /workshops/machine-week/lundi/equipe-et-roles/
  - /workshops/methodologie-de-projet/tutorials/creer-repo-template/
  - /workshops/methodologie-de-projet/tutorials/publier-son-site/
  - /workshops/methodologie-de-projet/tutorials/syntaxe-markdown/
  - /docs/tutorials/software/vscode-platformio/installation-vscode/
  - /workshops/methodologie-de-projet/tutorials/git-github-desktop-vscode/
  - /workshops/methodologie-de-projet/tutorials/journal-de-bord/
  - /workshops/machine-week/lundi/auditer-la-machine/

ressources:
  - /docs/references/machines/vevor-3018/
  - /docs/references/software/g-code/
  - /docs/references/software/grbl-1-1/
  - /docs/references/software/ugs/
---

## Le projet

Une fraiseuse CNC est un **portique XYZ piloté en G-code** : trois axes motorisés qui amènent un outil à une position précise. Remplacer la fraise par un autre outil suffit à lui confier une tout autre tâche.

Pendant une semaine, chaque équipe prend en main une fraiseuse **VEVOR 3018**, apprend à la régler et à la piloter, valide cette maîtrise en fraisant une pièce en mousse, puis **la détourne vers une autre application** : un outil monté sur l'axe Z, commandé depuis le G-code, et un programme Python (écrit avec l'aide de l'IA) qui génère ce G-code.

## Objectifs

À la fin de la semaine, chaque équipe sait :

- auditer une machine à commande numérique : composants, carte, firmware, état, réglages ;
- mettre une machine en service : lire et ajuster ses réglages (par exemple la distance parcourue par un axe pour un tour de moteur), puis indiquer à la machine où se trouve la pièce à usiner (le « zéro pièce ») ;
- écrire et lire du G-code, le langage des machines à commande numérique, d'abord à la main, puis en le faisant produire par un logiciel à partir d'une pièce dessinée ;
- concevoir et fabriquer un outil adapté aux contraintes de la machine (impression 3D, découpe laser, électronique) ;
- générer du G-code avec un programme Python, en utilisant l'IA comme assistant de code et en restant capable d'expliquer chaque ligne ;
- traduire un besoin en cahier des charges technique ;
- documenter le projet pour qu'une autre équipe puisse le reprendre.

---

Photo : fraiseuse CNC 3018 Pro, [Peter Metz](https://www.flickr.com/photos/13688328@N03/51662076185), CC BY-NC-SA 2.0.
{: .is-size-7 .has-text-grey }
