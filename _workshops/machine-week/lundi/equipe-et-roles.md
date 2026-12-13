---
layout: documentation
hide_hero: true
component_toc: true
doc_header: true

title: Former l'équipe et répartir les rôles
subtitle: Se répartir les domaines techniques pour la semaine
description: Début du lundi après-midi. Les binômes du matin forment des équipes de quatre à cinq, chacun prend en charge un domaine technique, puis l'équipe organise son après-midi.
author: Adrien Bracq

time: 1
difficulty: 0
todo: 80

prerequisites:
  - label: Exercices de positionnement du matin
    link: /workshops/machine-week/lundi/positionnement-impression-3d/
softwares:
  - label: Aucun
    link: ""
hardwares:
  - label: Aucune machine requise
    link: ""
---

## Objectif

Une fraiseuse, cinq jours, quatre ou cinq personnes : le temps machine est la ressource rare de la semaine. Une équipe efficace ne se contente pas d'attendre son tour devant la fraiseuse ; pendant que l'un règle la machine, un autre dessine une pièce et un troisième prépare le G-code.

Ce fonctionnement suppose que chacun sache quel domaine il prend en charge. C'est l'objet des rôles, tous techniques. Ils ne cloisonnent pas le travail : chacun reste concerné par l'ensemble du projet et doit pouvoir expliquer ce qu'ont fait les autres.

## Étapes

{% include step-tuto.html
  greyBackground=true
  title="Étape 1 : Rejoindre son équipe"
  content="L'encadrant forme **cinq équipes de quatre à cinq étudiants** en regroupant les binômes du matin. Les exercices de positionnement lui ont montré les points forts de chacun en CAO, en impression et en découpe : chaque équipe réunit des compétences complémentaires.

Chaque équipe reçoit une fraiseuse, qu'elle garde jusqu'à vendredi." %}

{% include step-tuto.html
  greyBackground=true
  title="Étape 2 : Se répartir les rôles"
  content="Chaque membre prend en charge un domaine pour la semaine :

| Rôle | Responsable de |
|---|---|
| **Mécanique et conception** | Conception et fabrication des outils, montage sur la machine |
| **Électronique** | Choix et branchement de l'actionneur, mesures |
| **G-code et logiciel** | Réglages de la machine, programme Python, essais |

Avec trois rôles pour quatre ou cinq personnes, certains rôles sont tenus à plusieurs. Les rôles peuvent changer en cours de semaine si l'équipe le juge utile. Le planning et l'organisation du travail sont l'affaire de toute l'équipe.

La documentation n'est pas un rôle : chacun documente ce qu'il fait, au moment où il le fait." %}

{% include step-tuto.html
  greyBackground=true
  title="Étape 3 : Organiser l'après-midi"
  content="Deux chantiers avancent en parallèle : la mise en place du dépôt de l'équipe et l'audit de la machine.

| Tâche | Par exemple | Page |
|---|---|---|
| Créer le dépôt et publier le site de l'équipe | Un membre, au choix | [Créer son repo depuis le template](/workshops/methodologie-de-projet/tutorials/creer-repo-template/?project=machine-week) |
| Auditer la mécanique | Mécanique et conception | [Auditer la machine](/workshops/machine-week/lundi/auditer-la-machine/?project=machine-week#la-mécanique-machine-hors-tension) |
| Auditer l'électronique | Électronique | [Auditer la machine](/workshops/machine-week/lundi/auditer-la-machine/?project=machine-week#lélectronique) |
| Relever le firmware et les réglages | G-code et logiciel | [Auditer la machine](/workshops/machine-week/lundi/auditer-la-machine/?project=machine-week#le-firmware-et-les-réglages) |
| Bilan de l'audit | Toute l'équipe | [Le bilan](/workshops/machine-week/lundi/auditer-la-machine/?project=machine-week#le-bilan) |

Cette répartition est une proposition, à adapter. Dès que le dépôt existe, chacun prépare son ordinateur pour y écrire : [Syntaxe Markdown](/workshops/methodologie-de-projet/tutorials/syntaxe-markdown/?project=machine-week), [installation de VS Code](/docs/tutorials/software/vscode-platformio/installation-vscode/?project=machine-week), [Git et GitHub avec VS Code](/workshops/methodologie-de-projet/tutorials/git-github-desktop-vscode/?project=machine-week), L'équipe ouvre ensuite son [journal de bord](/workshops/methodologie-de-projet/tutorials/journal-de-bord/?project=machine-week)." %}

{% include message.html title="Un journal pour toute l'équipe" message="Le tutoriel prévoit un journal par étudiant. Pendant la Machine Week, l'équipe n'en tient qu'un : renommez le dossier `docs/journal/etudiant-1` en `equipe`, donnez-lui le titre « Journal de l'équipe », et ajoutez une page par séance, rédigée en commun." status="is-info" icon="fas fa-book" %}

## Critères de validation

- [ ] Les rôles sont attribués et notés.
- [ ] Chacun sait par quelle tâche il commence.

Les rôles seront reportés dans le dépôt dès sa création, sur la page `equipe.md` du modèle.
