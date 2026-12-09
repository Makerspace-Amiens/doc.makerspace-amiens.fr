---
title: Machine Week
layout: project-home
permalink: /workshops/machine-week/
type: workshop
kind: project
project_slug: machine-week
project_tags:
  - CNC
  - G-code
description: "Une semaine pour prendre en main une fraiseuse CNC, fraiser une pièce, puis la détourner pour une autre mission."
subtitle: Maîtriser une machine, puis la détourner

special_sections:
  - label: L'atelier
    icon: fas fa-compass
    desc: "Le déroulé de la semaine, les missions au choix et ce sur quoi les équipes sont évaluées."
    items:
      - /workshops/machine-week/syllabus/
      - /workshops/machine-week/missions/
      - /workshops/machine-week/evaluation/
  - label: La semaine
    icon: fas fa-calendar-alt
    desc: "Une page par jour : les créneaux, ce qu'il faut faire et ce qui doit être fini avant de partir."
    items:
      - /workshops/machine-week/jours/lundi/
      - /workshops/machine-week/jours/mardi/
      - /workshops/machine-week/jours/mercredi/
      - /workshops/machine-week/jours/jeudi/
      - /workshops/machine-week/jours/vendredi/

ressources:
  - /docs/references/machines/vevor-3018/
  - /docs/references/software/g-code/
  - /docs/references/software/grbl-1-1/
  - /docs/references/software/ugs/
  - /workshops/methodologie-de-projet/tutorials/creer-repo-template/
  - /workshops/methodologie-de-projet/tutorials/journal-de-bord/
---

## Le projet

Une fraiseuse CNC est un **portique XYZ piloté en G-code** : trois axes motorisés qui amènent un outil à une position précise. Remplacer la fraise par un autre outil suffit à lui confier une tout autre tâche.

Pendant une semaine, chaque équipe prend en main une fraiseuse **VEVOR 3018**, apprend à la régler et à la piloter, valide cette maîtrise en fraisant une pièce en mousse, puis **détourne la machine pour une mission** : un outil monté sur l'axe Z, commandé depuis le G-code, et un script Python (écrit avec l'aide de l'IA) qui génère le G-code de la mission.

## Objectifs

À la fin de la semaine, chaque équipe sait :

- auditer une machine à commande numérique : composants, carte, firmware, état, réglages ;
- mettre une machine en service : lire et ajuster ses réglages (par exemple la distance parcourue par un axe pour un tour de moteur), puis indiquer à la machine où se trouve la pièce à usiner (le « zéro pièce ») ;
- écrire et lire du G-code, le langage des machines à commande numérique, d'abord à la main, puis en le faisant produire par un logiciel à partir d'une pièce dessinée ;
- concevoir et fabriquer un outil adapté aux contraintes de la machine (impression 3D, découpe laser, électronique) ;
- générer du G-code avec un script Python, en utilisant l'IA comme assistant de code et en restant capable d'expliquer chaque ligne ;
- traduire un besoin en cahier des charges technique ;
- documenter le projet pour qu'une autre équipe puisse le reprendre.
