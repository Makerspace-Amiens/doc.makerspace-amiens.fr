---
layout: slides
title: "Machine Week : lundi"
subtitle: Faire le point, former les équipes, auditer la machine
description: Support projeté le lundi matin de la Machine Week. Le programme de la semaine, les exercices de positionnement du matin et le travail d'équipe de l'après-midi.
author: Adrien Bracq
kicker: MakerSpace Amiens
back_link: /workshops/machine-week/
---

## La semaine

| Jour | Au programme | Attendu en fin de journée |
|---|---|---|
| **Lundi** | Positionnement, audit de la machine | L'audit est dans le dépôt |
| **Mardi** | Mise en service, fraisage | La pièce en mousse est fraisée |
| **Mercredi** | Cahier des charges, outil, programme | L'outil est en fabrication |
| **Jeudi matin** | Montage et mise au point | La tâche a été exécutée une fois |
| **Vendredi matin** | Démonstration, documentation | Le dépôt est rendu |
{: .table-dense}

[Syllabus](/workshops/machine-week/syllabus/){: .doc-link} [Évaluation](/workshops/machine-week/evaluation/){: .doc-link}

---

## La machine

<div class="columns" markdown="1">
<div markdown="1">

![Fraiseuse CNC 3018 Pro en cours d'usinage](/workshops/machine-week/hero.jpg){: .img-md}

</div>
<div markdown="1">

- Un portique à trois axes piloté en G-code
- Une carte sous GRBL, 40 mm de course en Z
- Une machine par équipe, pour la semaine
- Mardi, vous apprenez à la maîtriser
- Mercredi, vous la détournez

</div>
</div>

[VEVOR 3018](/docs/references/machines/vevor-3018/){: .doc-link} [G-code](/docs/references/software/g-code/){: .doc-link}

---

## Cinq sujets au choix

1. Prendre et ranger des jetons
2. Tamponner une image
3. Dessiner en pointillé
4. Jouer au morpion
5. Mesurer une surface

Chaque équipe traite un sujet différent, avec un outil monté sur l'axe Z et un programme Python qui génère le G-code.
{: .caption}

[Les sujets](/workshops/machine-week/sujets/){: .doc-link}

---

<!-- .slide: class="slide-section" -->

## Ce matin

Positionnement en CAO, impression 3D et découpe laser

---

## Pourquoi un positionnement

- Toute la semaine, vous concevrez et fabriquerez des pièces
- Mardi, un porte-feutre ; mercredi, l'outil de votre projet
- L'encadrant fait le point sur le niveau de chacun dès le premier jour
- Ce bilan sert à former des équipes équilibrées
- Il n'est pas noté

---

## Organisation

- Vous travaillez en **binôme**, avec les logiciels de votre choix
- Lancez l'impression, puis passez à la découpe pendant qu'elle tourne
- Les pages du site vous guident : travaillez en autonomie
- Chaque pièce terminée est présentée à l'encadrant pour validation
- Gardez photos et relevés : ils iront dans le dépôt de l'équipe

---

## 1. CAO et impression 3D

![Plan coté de l'équerre à nervure](/workshops/machine-week/lundi/positionnement-impression-3d/plan-equerre.svg)

[Positionnement : CAO et impression 3D](/workshops/machine-week/lundi/positionnement-impression-3d/?project=machine-week){: .doc-link}

---

## 2. Découpe laser

![Plan de la plaque à fente](/workshops/machine-week/lundi/positionnement-decoupe-laser/plan-croix.svg)

[Positionnement : découpe laser](/workshops/machine-week/lundi/positionnement-decoupe-laser/?project=machine-week){: .doc-link}

---

## Critères de validation

| | CAO et impression 3D | Découpe laser |
|---|---|---|
| **Fichier** | Esquisses entièrement contraintes | Épaisseur et kerf mesurés |
| **Fabrication** | Impression lancée sans aide | Découpe lancée sans aide |
| **Contrôle** | Écarts de cotes expliqués | Assemblage ajusté, sans jeu |
{: .table-dense}

En cas de difficulté : la page du site, puis l'assistant Ottonio, puis l'encadrant.
{: .caption}

---

<!-- .slide: class="slide-section" -->

## Cet après-midi

L'équipe, le dépôt et l'audit de la machine

---

## Équipes et rôles

| Rôle | Domaine pris en charge |
|---|---|
| Mécanique et conception | Conception, fabrication et montage des outils |
| Électronique | Actionneur, branchements, mesures |
| G-code et logiciel | Réglages de la machine, programme Python, essais |
{: .table-dense}

Cinq équipes de quatre à cinq étudiants, formées à partir des binômes. Un rôle peut être tenu par plusieurs personnes.
{: .caption}

[Former l'équipe](/workshops/machine-week/lundi/equipe-et-roles/?project=machine-week){: .doc-link}

---

## Le dépôt de l'équipe

1. Créer le dépôt à partir du modèle et publier le site
2. Apprendre la syntaxe Markdown
3. Installer VS Code et y cloner le dépôt
4. Ouvrir le journal de bord de l'équipe

Dès ce soir, le dépôt contient les relevés du matin et l'audit.
{: .caption}

[Créer son repo](/workshops/methodologie-de-projet/tutorials/creer-repo-template/?project=machine-week){: .doc-link} [Publier son site](/workshops/methodologie-de-projet/tutorials/publier-son-site/?project=machine-week){: .doc-link} [Markdown](/workshops/methodologie-de-projet/tutorials/syntaxe-markdown/?project=machine-week){: .doc-link} [VS Code](/docs/tutorials/software/vscode-platformio/installation-vscode/?project=machine-week){: .doc-link} [Git et VS Code](/workshops/methodologie-de-projet/tutorials/git-github-desktop-vscode/?project=machine-week){: .doc-link} [Journal de bord](/workshops/methodologie-de-projet/tutorials/journal-de-bord/?project=machine-week){: .doc-link}

---

## Auditer la machine

- **Mécanique**, hors tension : axes, transmission, jeux, courses
- **Électronique** : carte de commande, connecteurs, alimentation
- **Firmware** : version (`$I`) et réglages (`$$`), à expliquer
- **Bilan en équipe** : ce qui fonctionne, ce qui pose question, ce qui manque

Aucun réglage ne se modifie aujourd'hui : ce sera le travail de mardi.
{: .caption}

[Auditer la machine](/workshops/machine-week/lundi/auditer-la-machine/?project=machine-week){: .doc-link}

---

## Avant de partir

- Le dépôt est créé, chacun y a accès, les rôles sont notés
- Les relevés et photos du matin sont dans le dépôt
- L'audit est complet, bilan compris
- L'équipe a préparé son planning de mardi
- La première page du journal de l'équipe est écrite
