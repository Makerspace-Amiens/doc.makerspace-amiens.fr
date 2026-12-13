---
layout: slides
title: "Machine Week : mercredi"
subtitle: Détourner la machine, du sujet à l'outil et au programme
description: Support projeté le mercredi matin. Choix du sujet, cahier des charges et croquis le matin, outil, commande et programme Python l'après-midi.
author: Adrien Bracq
kicker: MakerSpace Amiens
back_link: /workshops/machine-week/
---

## Hier, aujourd'hui

- **Hier** : la machine est maîtrisée, la pièce en mousse est fraisée
- **Aujourd'hui** : l'équipe la détourne vers une autre tâche
- C'est la journée la plus chargée : jeudi et vendredi ne durent qu'une matinée
- Ce qui n'est pas lancé ce soir sera difficilement prêt vendredi

---

## La journée

| | Étape | Proposé à | Durée |
|---|---|---|---|
| **Matin** | 18. Choisir son sujet | Toute l'équipe | 30 min |
| | 19. Rédiger le cahier des charges | Toute l'équipe | 1 h |
| | 20. Esquisser l'outil et se répartir le travail | Toute l'équipe | 1 h |
| **Après-midi** | 21. Dessiner et fabriquer l'outil | Mécanique et conception | 2 h 30 |
| *en parallèle* | 22. Préparer la commande de l'outil | Électronique | 1 h 30 |
| | 23. Écrire le programme Python | G-code et logiciel | 2 h 30 |
| **Fin de journée** | 24. Essayer le programme au feutre | Toute l'équipe | 30 min |
{: .table-dense}

---

<!-- .slide: class="slide-section" -->

## Ce matin

Choisir, préciser, esquisser

---

## 18. Cinq sujets

| Sujet | Outil | Électronique | Difficulté |
|---|---|---|---|
| Prendre et ranger | Ventouse | Pompe à vide | Moyenne |
| Tamponner une image | Tampon encreur | Aucune | Faible |
| Dessiner en pointillé | Feutre | Aucune | Faible à moyenne |
| Jouer au morpion | Ventouse | Pompe à vide | Élevée |
| Mesurer une surface | Pointe de contact | Micro-interrupteur | Élevée |
{: .table-dense}

Le bon critère : ce que l'équipe peut mener à terme en une journée et demie. Deux équipes ne traitent pas le même sujet.
{: .caption}

[Choisir son sujet](/workshops/machine-week/mercredi/choisir-son-sujet/?project=machine-week){: .doc-link} [Les sujets](/workshops/machine-week/sujets/){: .doc-link}

---

## 19. Le cahier des charges

- Que doit faire la machine, exactement ?
- À combien d'endroits, disposés comment, avec quelle précision ?
- Dans quel ordre, avec quelles pauses, en combien de temps ?
- **À quoi verra-t-on, vendredi, que le résultat est atteint ?**

Une page, chiffrée : « précis » ne se mesure pas, « à 1 mm près » se mesure.
{: .caption}

[Rédiger le cahier des charges](/workshops/machine-week/mercredi/cahier-des-charges/?project=machine-week){: .doc-link}

---

## 20. Esquisser avant de dessiner

- Plusieurs idées à main levée, en quelques minutes chacune
- Fixation sur l'axe Z : partir du porte-feutre de mardi
- Course en Z, outil relevé comme abaissé ; 12 V si l'outil se commande
- Une solution retenue, ses raisons notées, puis le planning jusqu'à vendredi

[Esquisser l'outil](/workshops/machine-week/mercredi/esquisser-outil/?project=machine-week){: .doc-link}

---

<!-- .slide: class="slide-section" -->

## Cet après-midi

L'outil, sa commande et le programme, en parallèle

---

## 21. L'outil

- Partir de la fixation du porte-feutre
- Des pièces petites et simples : une impression ratée à 17 h ne se relance pas
- Impression 3D pour un volume, découpe laser pour une pièce plate
- Un réglage là où une cote est incertaine
- Lancé en fabrication avant ce soir

[Dessiner et fabriquer l'outil](/workshops/machine-week/mercredi/fabriquer-outil/?project=machine-week){: .doc-link} [Fixer sur un profilé](/docs/how-to-guides/fixer-sur-profile-alu/){: .doc-link}

---

## 22. La commande de l'outil

- Une **sortie actionneur 12 V**, préparée par l'encadrant : `M3 S1000` en marche, `M5` à l'arrêt
- Courant mesuré au multimètre, compatible avec la sortie
- Diode de roue libre soudée aux bornes d'un moteur ou d'une bobine
- Broche débranchée tant que l'outil est monté
- **Rien ne se branche directement sur la carte de commande**

[Préparer la commande de l'outil](/workshops/machine-week/mercredi/commander-outil/?project=machine-week){: .doc-link}

---

## 23. Le programme Python

```text
G0 Z5            ; monter
G0 X30 Y40       ; aller au point
G1 Z-2 F200      ; descendre
M3 S1000         ; outil en marche
G4 P1            ; attendre 1 seconde
M5               ; outil à l'arrêt
G0 Z5            ; remonter
```

Un en-tête, cette séquence pour chaque point, une fin. L'IA aide à l'écrire ; chacun doit savoir en expliquer chaque ligne.
{: .caption}

[Écrire le programme Python](/workshops/machine-week/mercredi/programme-python/?project=machine-week){: .doc-link}

---

## 24. L'essai au feutre

- Le programme, sans `M3` ni `M5`, avec le porte-feutre de mardi
- Un point tracé à chaque endroit où l'outil agira
- Positions, espacement et ordre vérifiés sans rien risquer
- Jeudi matin, il ne reste plus qu'à monter l'outil

[Essayer le programme au feutre](/workshops/machine-week/mercredi/essayer-au-feutre/?project=machine-week){: .doc-link}

---

## Avant de partir

- Le cahier des charges et son critère de réussite sont dans le dépôt
- L'outil est dessiné et sa fabrication est lancée
- L'actionneur est prêt : 12 V, courant mesuré, diode en place
- Le programme produit un G-code complet, essayé au feutre
- Le planning de jeudi matin est prêt, le journal de bord à jour
