---
layout: slides
title: Machine Week
subtitle: Maîtriser une machine, puis la détourner
description: Support projeté le lundi matin. La présentation de l'atelier (objectifs, programme, sujets, évaluation), puis le déroulé de la journée de lundi.
author: Adrien Bracq
kicker: MakerSpace Amiens
back_link: /workshops/machine-week/
---

<!-- .slide: class="slide-section" -->

## L'atelier

Ce que vous allez faire cette semaine, et sur quoi vous serez évalués

---

## Une même famille de machines

<div class="columns" markdown="1">
<div markdown="1">

![Imprimante 3D de bureau](/workshops/machine-week/syllabus/imprimante-3d.jpg){: .img-sm}

</div>
<div markdown="1">

![Fraiseuse CNC de bureau](/workshops/machine-week/syllabus/fraiseuse-cnc.jpg){: .img-sm}

</div>
<div markdown="1">

![FarmBot, un portique au-dessus d'un potager](/workshops/machine-week/syllabus/farmbot.jpg){: .img-sm}

</div>
</div>

Des moteurs déplacent un outil le long d'axes, une carte exécute une liste d'instructions écrite en **G-code**. Comprendre l'une de ces machines, c'est comprendre les autres, et pouvoir s'en servir pour autre chose : le FarmBot n'est qu'un portique à trois axes posé au-dessus d'un potager.
{: .caption}

---

## Le but de la semaine

<div class="columns" markdown="1">
<div markdown="1">

### Maîtriser la machine

*Lundi et mardi*

- Ouvrir la fraiseuse et en faire l'audit
- La régler et la mettre en service
- Écrire du G-code à la main
- Fraiser une pièce en mousse : c'est la preuve que la machine est maîtrisée

</div>
<div markdown="1">

### La détourner

*Mercredi à vendredi*

- Remplacer la fraise par un outil conçu par l'équipe
- Écrire un programme Python qui produit le G-code de la tâche
- Faire exécuter cette tâche en public, vendredi

</div>
</div>

---

## La machine

<div class="columns" markdown="1">
<div markdown="1">

![Fraiseuse CNC 3018 Pro en cours d'usinage](/workshops/machine-week/hero.jpg){: .img-md}

</div>
<div markdown="1">

- Une fraiseuse de bureau **VEVOR 3018**, une par équipe
- Un portique à trois axes piloté en G-code par une carte sous GRBL
- Une surface de travail de 30 × 18 cm, 40 mm de course en Z
- Pas de capteurs de fin de course : l'origine se règle à la main
- Une sortie 12 V préparée pour l'outil, commandée par `M3` et `M5`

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

Chaque équipe traite un sujet différent, avec un outil monté sur l'axe Z et un programme Python qui génère le G-code. Le choix se fait mercredi matin.
{: .caption}

[Les sujets](/workshops/machine-week/sujets/){: .doc-link}

---

## Le programme

| Jour | Au programme | Attendu en fin de journée |
|---|---|---|
| **Lundi** | Positionnement, équipes, audit de la machine | L'audit est dans le dépôt |
| **Mardi** | Mise en service, G-code, fraisage | La pièce en mousse est fraisée |
| **Mercredi** | Cahier des charges, outil, programme | L'outil est en fabrication |
| **Jeudi matin** | Montage et mise au point | La tâche a été exécutée une fois |
| **Vendredi matin** | Démonstration, documentation | Le dépôt est rendu |
{: .table-dense}

[Syllabus](/workshops/machine-week/syllabus/){: .doc-link}

---

## Ce que vous saurez faire

- Auditer une machine à commande numérique et lire ses réglages
- La mettre en service : régler les axes, poser le zéro pièce
- Écrire du G-code à la main, puis le faire produire par un logiciel de FAO
- Concevoir et fabriquer un outil adapté aux contraintes de la machine
- Générer du G-code avec un programme Python, écrit avec l'aide de l'IA
- Traduire un besoin en cahier des charges
- Documenter le projet pour qu'une autre équipe puisse le reprendre

---

## L'évaluation

| | Compétence | Quand |
|---|---|---|
| **C1** | Prise en main de la machine | Lundi, mardi |
| **C2** | Maîtrise du G-code | Mardi |
| **C3** | Conception de l'outil | Mercredi à vendredi |
| **C4** | Programme de génération du G-code | Mercredi à vendredi |
| **C5** | Démonstration | Vendredi |
| **C6** | Documentation | Toute la semaine |
| **C7** | Travail d'équipe | Toute la semaine |
{: .table-dense}

Quatre niveaux par compétence : non atteint, en cours, **acquis** (la cible), expert. Toutes ont le même poids, et l'évaluation est collective : chacun doit savoir expliquer le travail des autres.
{: .caption}

[Évaluation](/workshops/machine-week/evaluation/){: .doc-link}

---

## Ce qu'il faut rendre

- **Le dépôt GitHub de l'équipe**, écrit au fil des jours : audit, mise en service, G-code, fraisage, cahier des charges, outil, programme, essais, bilan et journal de bord
- **La pièce fraisée en mousse**, mardi
- **La démonstration publique**, vendredi matin, précédée d'une courte présentation orale

Le fraisage en mousse conditionne la suite : sans lui, pas de détournement.
{: .caption}

---

## Les règles de la semaine

- Les machines du MakerSpace ne s'utilisent qu'après la formation correspondante
- Un nouveau G-code se teste toujours **à vide**, outil relevé, avant d'être exécuté
- Repérer l'arrêt d'urgence avant chaque lancement, lunettes pendant le fraisage
- Couper l'alimentation avant de toucher au câblage ; aucun module laser sur les fraiseuses
- L'IA est autorisée pour le programme Python, à condition que chacun sache en expliquer chaque ligne et que son usage soit indiqué dans le dépôt

---

<!-- .slide: class="slide-section" -->

## Lundi : faire le point

Positionnement le matin, équipe, dépôt et audit de la machine l'après-midi

---

## La journée

| Créneau | Étapes | Durée |
|---|---|---|
| **Matin, en binôme** | 1. Positionnement : CAO et impression 3D | 1 h |
| | 2. Positionnement : découpe laser | 1 h |
| **Après-midi, en équipe** | 3. Former l'équipe et répartir les rôles | 30 min |
| | 4 à 9. Créer, publier et cloner le dépôt, ouvrir le journal de bord | 2 h 10 |
| | 10. Auditer la machine | 2 h |
{: .table-dense}

Les étapes sont numérotées sur la page de l'atelier : chacune se valide avant de passer à la suivante.
{: .caption}

[Page de l'atelier](/workshops/machine-week/){: .doc-link}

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

![Plan de l'équerre à fixer sur un profilé 20-20](/workshops/machine-week/lundi/positionnement-decoupe-laser/plan-equerre-profile.svg)

[Positionnement : découpe laser](/workshops/machine-week/lundi/positionnement-decoupe-laser/?project=machine-week){: .doc-link}

---

## Critères de validation

| | CAO et impression 3D | Découpe laser |
|---|---|---|
| **Fichier** | Esquisses entièrement contraintes | Épaisseur et kerf mesurés |
| **Fabrication** | Impression lancée sans aide | Découpe lancée sans aide |
| **Contrôle** | Écarts de cotes expliqués | Assemblage ajusté, équerre fixée sur le profilé sans jeu |
{: .table-dense}

En cas de difficulté : la page du site, puis l'assistant Ottonio, puis l'encadrant.
{: .caption}

---

<!-- .slide: class="slide-section" -->

## Cet après-midi

L'équipe, le dépôt et l'audit de la machine

---

## 3. Équipes et rôles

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

{: start="4"}
4. Créer le dépôt à partir du modèle
5. Publier le site avec GitHub Pages
6. Apprendre la syntaxe Markdown
7. Installer VS Code
8. Cloner le dépôt et travailler avec Git dans VS Code
9. Ouvrir le journal de bord de l'équipe

Dès ce soir, le dépôt contient les relevés du matin et l'audit.
{: .caption}

[Créer son repo](/workshops/methodologie-de-projet/tutorials/creer-repo-template/?project=machine-week){: .doc-link} [Publier son site](/workshops/methodologie-de-projet/tutorials/publier-son-site/?project=machine-week){: .doc-link} [Markdown](/workshops/methodologie-de-projet/tutorials/syntaxe-markdown/?project=machine-week){: .doc-link} [VS Code](/docs/tutorials/software/vscode-platformio/installation-vscode/?project=machine-week){: .doc-link} [Git et VS Code](/workshops/methodologie-de-projet/tutorials/git-github-desktop-vscode/?project=machine-week){: .doc-link} [Journal de bord](/workshops/methodologie-de-projet/tutorials/journal-de-bord/?project=machine-week){: .doc-link}

---

## 10. Auditer la machine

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
