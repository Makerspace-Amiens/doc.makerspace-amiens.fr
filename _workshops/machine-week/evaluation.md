---
layout: documentation
hide_hero: true
component_toc: true
doc_header: true

title: Évaluation de l'atelier
subtitle: Sept compétences, quatre niveaux
description: La grille d'évaluation par compétences de l'atelier Machine Week, de la prise en main de la machine à la démo de la mission.
author: Adrien Bracq

todo: 60
---

## Principe

L'atelier est évalué **par compétences**. Pour chacune, l'encadrant situe l'équipe sur quatre niveaux, à partir de ce qu'il a observé pendant la semaine, du dépôt GitHub et de la démo du vendredi.

| Niveau | Signification |
|---|---|
| **1. Non atteint** | La compétence n'est pas démontrée, ou seulement avec une aide constante |
| **2. En cours** | Démontrée en partie, ou avec une aide importante |
| **3. Acquis** | Démontrée en autonomie, ce qui est attendu de toutes les équipes |
| **4. Expert** | Au-delà de l'attendu : initiative, approfondissement, transmission aux autres équipes |

Le niveau **Acquis** est la cible. Le niveau Expert valorise ce qui va plus loin, il n'est pas exigé.

Toutes les compétences ont le même poids, et l'évaluation est **collective** : chaque membre de l'équipe reçoit les mêmes niveaux. C'est pourquoi plusieurs critères demandent que chacun sache expliquer le travail des autres.

Les cinq [missions](/workshops/machine-week/missions/) n'ont pas la même difficulté, et ce n'est pas la difficulté de la mission qui est évaluée. Une mission simple, menée jusqu'au bout et mesurée, peut atteindre le niveau Expert ; une mission ambitieuse qui ne fonctionne pas le vendredi, non.

## La grille

Les compétences suivent l'ordre de la semaine : C1 et C2 se jouent lundi et mardi, C3 à C5 du mercredi au vendredi, C6 et C7 tout au long de la semaine.

### C1. Prise en main de la machine

| Niveau | Critères observables |
|---|---|
| 1 | Audit absent ou réduit à une liste de composants sans vérification |
| 2 | Audit fait mais incomplet (carte, firmware ou réglages non identifiés) ; mise en service avec l'aide de l'encadrant |
| 3 | Audit complet et documenté : mécanique, carte, version de GRBL, liste des réglages relevée et expliquée, bilan. Déplacements mesurés sur les trois axes, réglages relus un par un et chaque modification justifiée (dont les limites matérielles). Zéro pièce posé en autonomie par chaque membre |
| 4 | Réglages corrigés après mesure avec un calcul documenté, défauts de la machine relevés et solutions proposées pour les équipes suivantes |

### C2. Maîtrise du G-code

| Niveau | Critères observables |
|---|---|
| 1 | Pas de G-code écrit à la main, pièce en mousse non fraisée |
| 2 | G-code écrit à la main avec des erreurs, ou pièce en mousse fraisée avec une aide importante |
| 3 | G-code du carré et des initiales correct et commenté. Pièce en mousse fraisée à partir d'un dessin 3D et d'un G-code produit par Kiri:Moto, avec des choix de coupe (diamètre de fraise, vitesse, profondeur de passe) justifiés. Le G-code produit a été lu avant d'être lancé |
| 4 | Le G-code de Kiri:Moto est commenté ligne à ligne sur ses parties clés, et les choix de coupe sont améliorés après un premier essai |

### C3. Conception de l'outil

| Niveau | Critères observables |
|---|---|
| 1 | Pas d'outil fabriqué, ou outil inutilisable sur la machine |
| 2 | Outil fabriqué mais qui ne respecte pas une contrainte (course en Z, encombrement, fixation, tension ou courant de l'actionneur) |
| 3 | Outil dessiné en 3D, fabriqué au MakerSpace et fixé sur l'axe Z. S'il a un actionneur : 12 V, courant mesuré, diode de roue libre en place, branché sur la sortie actionneur. Choix de conception expliqués dans le dépôt |
| 4 | Plusieurs versions de l'outil, chacune justifiée par ce que l'essai précédent a appris |

### C4. Programme de génération du G-code

| Niveau | Critères observables |
|---|---|
| 1 | Pas de programme, ou G-code écrit à la main pour la mission |
| 2 | Le programme produit un G-code incomplet ou faux, ou l'équipe ne sait pas expliquer ce qu'il fait |
| 3 | Le programme produit un G-code complet (en-tête, motif répété pour chaque point, fin), vérifié dans un visualiseur et essayé au feutre avant la mission. Chaque membre de l'équipe sait en expliquer chaque ligne. L'usage de l'IA est indiqué dans le dépôt |
| 4 | Programme paramétrable (nombre de points, dimensions, durées réglables sans toucher au code), ordre des déplacements optimisé, ou fonction propre à la mission poussée plus loin (stratégie de jeu, carte du relief, tri des points...) |

### C5. Démo de la mission

| Niveau | Critères observables |
|---|---|
| 1 | Pas de démo, ou machine qui ne bouge pas |
| 2 | Démo partielle : l'outil ou le programme fonctionne, pas les deux ensemble |
| 3 | La mission s'exécute de bout en bout depuis le G-code généré. Le critère de réussite du cahier des charges est mesuré pendant la démo. La présentation orale explique clairement le fonctionnement et les limites de la mission |
| 4 | Mission fiable sur plusieurs passages, résultat mesuré et comparé au cahier des charges, écarts expliqués |

### C6. Documentation

| Niveau | Critères observables |
|---|---|
| 1 | Dépôt vide ou quasi vide |
| 2 | Livrables présents mais incomplets, ou incompréhensibles sans explication orale ; documentation écrite par une partie de l'équipe seulement |
| 3 | Tous les livrables présents (voir [ce qu'il faut rendre](/workshops/machine-week/syllabus/#ce-quil-faut-rendre)), pages structurées, photos légendées. Chaque membre a documenté sa propre partie et tenu son journal de bord. Une autre équipe pourrait reproduire la mise en service et la mission |
| 4 | Documentation directement réutilisable par la promo suivante, choix techniques tracés avec leurs alternatives, essais ratés expliqués |

### C7. Travail d'équipe

| Niveau | Critères observables |
|---|---|
| 1 | Travail porté par une partie de l'équipe, rôles non définis |
| 2 | Rôles définis mais déséquilibrés, ou tâches menées les unes après les autres autour de la machine |
| 3 | Rôles clairs et tenus, tâches menées en parallèle, chacun contribue et sait expliquer le travail des autres |
| 4 | Rotation des rôles assumée, entraide avec les autres équipes |

## Avant la démo

Relire la grille en équipe à la fin du jeudi matin : chaque critère du niveau **Acquis** doit pouvoir se montrer, dans le dépôt ou sur la machine. Ce qui manque devient la liste de travail du vendredi.
