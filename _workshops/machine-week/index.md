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
start_url: /workshops/machine-week/slides/lundi/
hide_tutorials: true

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
    numbered: true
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
  - label: "Mardi : maîtriser"
    icon: fas fa-calendar-day
    numbered: true
    desc: "Mise en service, porte-feutre et premier G-code le matin ; de la CAO au fraisage d'une pièce en mousse l'après-midi. Les étapes 11 à 13, puis 15 et 16, se mènent en parallèle."
    items:
      - /workshops/machine-week/slides/mardi/
      - /workshops/machine-week/mardi/mettre-en-service/
      - /workshops/machine-week/mardi/porte-feutre/
      - /workshops/machine-week/mardi/premier-g-code/
      - /workshops/machine-week/mardi/zero-piece-et-trace/
      - /workshops/machine-week/mardi/dessiner-piece-mousse/
      - /workshops/machine-week/mardi/preparer-g-code-kiri/
      - /workshops/machine-week/mardi/fraiser-piece-mousse/
  - label: "Mercredi : concevoir et fabriquer"
    icon: fas fa-calendar-day
    numbered: true
    desc: "Choix du sujet, cahier des charges et croquis le matin ; l'outil, sa commande et le programme Python l'après-midi, en parallèle (étapes 21 à 23)."
    items:
      - /workshops/machine-week/slides/mercredi/
      - /workshops/machine-week/mercredi/choisir-son-sujet/
      - /workshops/machine-week/mercredi/cahier-des-charges/
      - /workshops/machine-week/mercredi/esquisser-outil/
      - /workshops/machine-week/mercredi/fabriquer-outil/
      - /workshops/machine-week/mercredi/commander-outil/
      - /workshops/machine-week/mercredi/programme-python/
      - /workshops/machine-week/mercredi/essayer-au-feutre/
  - label: "Jeudi et vendredi matin : faire fonctionner, démontrer"
    icon: fas fa-calendar-day
    numbered: true
    desc: "Deux matinées de 3 h. Jeudi : monter l'outil, l'essayer étape par étape, préparer la démonstration. Vendredi : la démonstration publique, puis la fin du dépôt."
    items:
      - /workshops/machine-week/slides/jeudi-vendredi/
      - /workshops/machine-week/jeudi-vendredi/monter-outil/
      - /workshops/machine-week/jeudi-vendredi/essais-progressifs/
      - /workshops/machine-week/jeudi-vendredi/preparer-demonstration/
      - /workshops/machine-week/jeudi-vendredi/demonstration/
      - /workshops/machine-week/jeudi-vendredi/finir-depot-et-ranger/

# Durée de chaque étape dans cet atelier, en minutes (lecture et réalisation).
# Prime sur le time: des pages, partagées avec d'autres ateliers.
durations:
  /workshops/machine-week/lundi/positionnement-impression-3d/: 60
  /workshops/machine-week/lundi/positionnement-decoupe-laser/: 60
  /workshops/machine-week/lundi/equipe-et-roles/: 30
  /workshops/methodologie-de-projet/tutorials/creer-repo-template/: 30
  /workshops/methodologie-de-projet/tutorials/publier-son-site/: 20
  /workshops/methodologie-de-projet/tutorials/syntaxe-markdown/: 20
  /docs/tutorials/software/vscode-platformio/installation-vscode/: 20
  /workshops/methodologie-de-projet/tutorials/git-github-desktop-vscode/: 20
  /workshops/methodologie-de-projet/tutorials/journal-de-bord/: 20
  /workshops/machine-week/lundi/auditer-la-machine/: 120
  /workshops/machine-week/mardi/mettre-en-service/: 90
  /workshops/machine-week/mardi/porte-feutre/: 90
  /workshops/machine-week/mardi/premier-g-code/: 60
  /workshops/machine-week/mardi/zero-piece-et-trace/: 45
  /workshops/machine-week/mardi/dessiner-piece-mousse/: 45
  /workshops/machine-week/mardi/preparer-g-code-kiri/: 60
  /workshops/machine-week/mardi/fraiser-piece-mousse/: 90
  /workshops/machine-week/mercredi/choisir-son-sujet/: 30
  /workshops/machine-week/mercredi/cahier-des-charges/: 60
  /workshops/machine-week/mercredi/esquisser-outil/: 60
  /workshops/machine-week/mercredi/fabriquer-outil/: 150
  /workshops/machine-week/mercredi/commander-outil/: 90
  /workshops/machine-week/mercredi/programme-python/: 150
  /workshops/machine-week/mercredi/essayer-au-feutre/: 30
  /workshops/machine-week/jeudi-vendredi/monter-outil/: 45
  /workshops/machine-week/jeudi-vendredi/essais-progressifs/: 90
  /workshops/machine-week/jeudi-vendredi/preparer-demonstration/: 45
  /workshops/machine-week/jeudi-vendredi/demonstration/: 90
  /workshops/machine-week/jeudi-vendredi/finir-depot-et-ranger/: 90

# Toutes les étapes de la semaine, dans l'ordre : sert à la barre de progression
# et au précédent / suivant dans les pages. Affichées par jour dans special_sections.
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
  - /workshops/machine-week/mardi/mettre-en-service/
  - /workshops/machine-week/mardi/porte-feutre/
  - /workshops/machine-week/mardi/premier-g-code/
  - /workshops/machine-week/mardi/zero-piece-et-trace/
  - /workshops/machine-week/mardi/dessiner-piece-mousse/
  - /workshops/machine-week/mardi/preparer-g-code-kiri/
  - /workshops/machine-week/mardi/fraiser-piece-mousse/
  - /workshops/machine-week/mercredi/choisir-son-sujet/
  - /workshops/machine-week/mercredi/cahier-des-charges/
  - /workshops/machine-week/mercredi/esquisser-outil/
  - /workshops/machine-week/mercredi/fabriquer-outil/
  - /workshops/machine-week/mercredi/commander-outil/
  - /workshops/machine-week/mercredi/programme-python/
  - /workshops/machine-week/mercredi/essayer-au-feutre/
  - /workshops/machine-week/jeudi-vendredi/monter-outil/
  - /workshops/machine-week/jeudi-vendredi/essais-progressifs/
  - /workshops/machine-week/jeudi-vendredi/preparer-demonstration/
  - /workshops/machine-week/jeudi-vendredi/demonstration/
  - /workshops/machine-week/jeudi-vendredi/finir-depot-et-ranger/

# Guides pratiques utiles pendant la semaine (fixer l'outil, l'assembler, l'imprimer, travailler à plusieurs dans le dépôt)
how_to_guides:
  - /docs/how-to-guides/fixer-sur-profile-alu/
  - /docs/how-to-guides/fasteners-guide/
  - /docs/how-to-guides/3d-printing-insert/
  - /docs/how-to-guides/3d-printing-design-rules/
  - /docs/how-to-guides/3d-printing-troubleshooting/
  - /docs/how-to-guides/pull-requests-et-conflits-git/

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
