---
layout: slides
title: "Machine Week : mardi"
subtitle: Maîtriser la machine, du tracé au feutre au fraisage
description: Support projeté le mardi matin. Mise en service, porte-feutre et premier G-code le matin, de la CAO au fraisage d'une pièce en mousse l'après-midi.
author: Adrien Bracq
kicker: MakerSpace Amiens
back_link: /workshops/machine-week/
---

## Hier, aujourd'hui

- **Hier** : l'équipe a appris de quoi sa machine est faite, et a relevé ses réglages
- **Aujourd'hui** : elle apprend à s'en servir, jusqu'à fraiser une vraie pièce
- Le fraisage en mousse est le **point de passage obligé** : aucune équipe ne passe à la suite sans lui

---

## La journée

| | Étape | Proposé à | Durée |
|---|---|---|---|
| **Matin** | 11. Mettre la machine en service | G-code et logiciel | 1 h 30 |
| *en parallèle* | 12. Fabriquer le porte-feutre | Mécanique et conception | 1 h 30 |
| | 13. Écrire son premier G-code | Électronique | 1 h |
| **Fin de matinée** | 14. Poser le zéro pièce et tracer au feutre | Toute l'équipe | 45 min |
| **Après-midi** | 15. Dessiner la pièce à fraiser | Mécanique et conception | 45 min |
| *en parallèle* | 16. Préparer le G-code avec Kiri:Moto | G-code et logiciel | 1 h |
| **Fin de journée** | 17. Fraiser la pièce en mousse | Toute l'équipe | 1 h 30 |
{: .table-dense}

La répartition est une proposition : l'équipe l'adapte, à condition que chacun ait une tâche et sache expliquer celles des autres.
{: .caption}

---

<!-- .slide: class="slide-section" -->

## Ce matin

Mettre la machine en service, et lui faire tracer un premier G-code

---

## 11. Une machine ne mesure rien

- Elle envoie des impulsions à ses moteurs et **suppose** que l'axe a avancé
- Un réglage faux donne des pièces fausses, sans aucun message d'erreur
- Pour chaque axe : demander 100 mm, mesurer, corriger, **mesurer à nouveau**

nouvelle valeur = valeur actuelle × distance demandée / distance mesurée
{: .caption}

Relire aussi chaque réglage : correspond-il à ce que la machine possède vraiment ? Attention à `$21`.
{: .caption}

[Mettre la machine en service](/workshops/machine-week/mardi/mettre-en-service/?project=machine-week){: .doc-link} [GRBL 1.1](/docs/references/software/grbl-1-1/){: .doc-link}

---

## 12. Le porte-feutre

- Un feutre ne se serre pas dans la pince de la broche
- Un support imprimé le fixe sur l'axe Z, sans démonter la broche
- Le feutre peut-il reculer s'il descend trop bas ?
- Il doit être imprimé et monté avant la fin de la matinée

C'est le premier outil de l'équipe : mêmes contraintes que celui de mercredi.
{: .caption}

[Fabriquer le porte-feutre](/workshops/machine-week/mardi/porte-feutre/?project=machine-week){: .doc-link}

---

## 13. Le premier G-code

```text
G21 G90          ; millimètres, coordonnées absolues
G0 Z2            ; feutre relevé
G0 X10 Y10       ; premier coin
G1 Z-0.5 F200    ; feutre posé sur le papier
G1 X50 Y10 F600  ; quatre côtés
G1 X50 Y50
G1 X10 Y50
G1 X10 Y10
G0 Z2            ; feutre relevé
M30              ; fin du programme
```

Pas de `M3` avec le feutre. Puis les initiales de l'équipe, écrites sans modèle et vérifiées dans NC Viewer.
{: .caption}

[Écrire son premier G-code](/workshops/machine-week/mardi/premier-g-code/?project=machine-week){: .doc-link}

---

## 14. Le zéro pièce

- À la mise sous tension, la machine ne sait pas où elle se trouve
- L'équipe lui indique l'origine de la pièce : c'est le **zéro pièce**
- À refaire à chaque mise sous tension, chaque fois que la pièce bouge ou que l'outil change
- **Chaque membre** le pose au moins une fois
- Tout nouveau G-code s'essaie d'abord **à vide**, outil relevé

[Poser le zéro pièce et tracer au feutre](/workshops/machine-week/mardi/zero-piece-et-trace/?project=machine-week){: .doc-link}

---

<!-- .slide: class="slide-section" -->

## Cet après-midi

Du dessin à la pièce : CAO, FAO, usinage

---

## De la CAO à la pièce

| Étape | Outil | Ce qui en sort |
|---|---|---|
| **CAO** : dessiner la pièce | Logiciel de dessin 3D | Un modèle 3D (STL) |
| **FAO** : calculer le chemin de la fraise | Kiri:Moto, dans le navigateur | Un fichier G-code |
| **Usinage** : exécuter le G-code | UGS et la machine | La pièce |
{: .table-dense}

Le G-code produit fait des milliers de lignes : ce matin a servi à savoir le lire.
{: .caption}

---

## 15. Dessiner pour une fraiseuse

- Tout doit être visible depuis le dessus : pas de surplomb
- Un angle intérieur ne peut pas être plus vif que le rayon de la fraise
- Une poche plus étroite que la fraise ne sera pas usinée
- La pièce tient dans le brut, sa profondeur reste sous la longueur coupante

[Dessiner la pièce à fraiser](/workshops/machine-week/mardi/dessiner-piece-mousse/?project=machine-week){: .doc-link}

---

## 16. Kiri:Moto

- Décrire la machine, le brut et la fraise
- Choisir une ébauche puis une finition, et **justifier** vitesse d'avance et profondeur de passe
- Repérer où le logiciel place l'origine : le zéro pièce s'y posera
- **Lire le G-code produit** : en-tête, broche, premier passage, fin

[Préparer le G-code avec Kiri:Moto](/workshops/machine-week/mardi/preparer-g-code-kiri/?project=machine-week){: .doc-link}

---

## 17. Le fraisage

- Porte-feutre retiré, fraise serrée, mousse fixée à plat
- Zéro pièce à l'endroit choisi par Kiri:Moto
- Essai à vide, outil relevé au-dessus de la pièce
- Puis le fraisage : lunettes, cheveux attachés, une main près de l'arrêt d'urgence, personne ne quitte la machine

Une pièce ratée n'est pas un échec, à condition de comprendre pourquoi et de recommencer.
{: .caption}

[Fraiser la pièce en mousse](/workshops/machine-week/mardi/fraiser-piece-mousse/?project=machine-week){: .doc-link}

---

## Avant de partir

- Les mesures des axes et les réglages modifiés sont justifiés dans le dépôt
- Le porte-feutre, le carré et les initiales sont documentés, photos comprises
- Chaque membre a posé le zéro pièce
- La pièce en mousse est fraisée et documentée
- Le journal de bord de l'équipe est à jour
