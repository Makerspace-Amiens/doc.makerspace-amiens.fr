---
layout: documentation
hide_hero: true
component_toc: true
doc_header: true

title: "Jeudi matin : faire fonctionner"
subtitle: Monter l'outil, l'essayer, recommencer
description: La feuille de route du jeudi matin, trois heures pour monter l'outil sur la machine et faire fonctionner la mission au moins une fois de bout en bout.
author: Adrien Bracq

todo: 40
---

## La matinée en bref

| Durée | Activité | À la fin |
|---|---|---|
| **3 h** | Montage de l'outil, essais pas à pas, préparation de la démo | La mission a fonctionné au moins une fois de bout en bout |

Trois heures passent vite. L'équipe arrive avec le planning préparé mercredi soir et se met au travail sans attendre.

## Se répartir le travail

| Tâche | Proposition |
|---|---|
| Monter l'outil, ajuster les pièces, en refaire une si besoin | Mécanique et conception |
| Brancher l'actionneur sur la sortie actionneur, vérifier sa commande | Électronique |
| Corriger le programme au fil des essais | G-code et logiciel |
| Tenir l'horaire, préparer le déroulé de la démo | Chef de projet |
| **Tous ensemble** : les essais sur la machine | Toute l'équipe |

Chaque essai, réussi ou non, se note dans le dépôt : ce qui a été tenté, ce qui s'est passé, ce qui a été changé. Une vidéo de quelques secondes prise avec un téléphone en dit souvent plus qu'un long paragraphe.

## Monter l'outil

Machine hors tension, l'outil se fixe sur l'axe Z. Avant de rallumer :

- faire bouger l'axe Z à la main sur toute sa course : l'outil ne doit rien toucher, ni le plateau ni la structure ;
- vérifier que les câbles suivent les mouvements sans se tendre ni se coincer ;
- vérifier que la broche est débranchée, puis brancher l'actionneur sur la sortie actionneur, jamais sur la carte ;
- faire vérifier le branchement par l'encadrant avant le premier essai.

## Essayer, une étape à la fois

Lancer directement la mission complète, c'est s'exposer à ne pas savoir ce qui a raté. Mieux vaut avancer par étapes, et ne passer à la suivante que quand la précédente marche :

1. **L'outil seul.** Depuis la console d'UGS, envoyer `M3 S1000` puis `M5` : l'outil s'allume et s'éteint-il comme prévu ?
2. **Un seul point.** Poser le zéro pièce, puis faire agir l'outil à un seul endroit, à la main ou avec quelques lignes de G-code. Régler la profondeur de descente et la durée d'action.
3. **Le programme à vide.** Lancer le G-code produit par le programme avec l'outil relevé (ou le Z0 posé quelques centimètres au-dessus de la pièce) : les déplacements sont-ils ceux attendus ?
4. **La mission complète.** Seulement maintenant, en conditions réelles.

```mermaid!
flowchart LR
  A[Étape 1<br>l'outil seul] -- ça marche --> B[Étape 2<br>un seul point]
  B -- ça marche --> C[Étape 3<br>le programme à vide]
  C -- ça marche --> D[Étape 4<br>la mission complète]
  A -. échec .-> X[Chercher la cause,<br>changer une seule chose]
  B -. échec .-> X
  C -. échec .-> X
  D -. échec .-> X
  X -.-> A
```

Quand une étape échoue, chercher la cause avant de corriger : le problème vient-il de la mécanique, de l'actionneur, du programme ou du zéro pièce ? Changer une seule chose à la fois, sinon il devient impossible de savoir ce qui a réglé le problème.

## Préparer la démo

Vendredi, la démo est publique et commence par une courte présentation orale. Pendant les derniers essais, le chef de projet en prépare le déroulé avec l'équipe :

- qui présente quoi : la mission, l'outil, le programme ;
- comment le dire simplement, pour un public qui ne connaît pas la machine ;
- ce qui sera montré sur la machine, et combien de temps cela prend ;
- ce qui sera fait si la mission rate devant tout le monde (une vidéo d'un essai réussi est un bon filet de sécurité) ;
- les limites connues de la mission, à dire franchement plutôt qu'à cacher.

La matinée se termine par une relecture en équipe de la [grille d'évaluation](/workshops/machine-week/evaluation/) : chaque critère du niveau **Acquis** doit pouvoir se montrer, dans le dépôt ou sur la machine. Ce qui manque devient la liste de travail du vendredi.

## Avant de partir

- [ ] La mission a fonctionné au moins une fois de bout en bout, et une vidéo le prouve.
- [ ] Les essais sont notés dans le dépôt, ratés compris.
- [ ] Le déroulé de la démo est prêt, chacun sait ce qu'il présente.
- [ ] La grille d'évaluation a été relue ; ce qui manque est listé pour vendredi.
- [ ] Chaque membre a complété son journal de bord.
