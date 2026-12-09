---
layout: documentation
hide_hero: true
component_toc: true
doc_header: true

title: "Mardi : maîtriser"
subtitle: Mettre la machine en service, lui parler, puis fraiser
description: La feuille de route du mardi, mise en service et premiers G-code écrits à la main le matin, fraisage de la pièce en mousse l'après-midi, avec les tâches réparties dans l'équipe.
author: Adrien Bracq

todo: 40
---

## La journée en bref

| Créneau | Activité | À la fin |
|---|---|---|
| **Matin** | Mise en service, porte-feutre, G-code écrit à la main | La machine se déplace exactement où on le lui demande |
| **Après-midi** | Fraisage d'une pièce en mousse, du dessin au G-code | La pièce est fraisée : la machine est maîtrisée |

Lundi, l'équipe a appris de quoi sa machine est faite. Mardi, elle apprend à s'en servir. Le fraisage de l'après-midi est le **point de passage obligé** de la semaine : aucune équipe ne passe à la mission sans avoir fraisé sa pièce en mousse.

## Se répartir le travail

À quatre ou cinq autour d'une seule machine, la plupart attendent pendant qu'un seul agit. Le mardi est donc découpé en tâches qui avancent **en parallèle**, puis l'équipe se regroupe autour de la machine aux moments où tout le monde doit voir et comprendre.

Les rôles répartis lundi donnent une première idée de qui fait quoi (voir [les rôles](/workshops/machine-week/syllabus/#les-équipes-et-les-rôles)). Les tableaux ci-dessous sont une proposition : l'équipe peut l'adapter, à condition que chacun ait une tâche et que **chacun sache poser le zéro pièce** à la fin de la journée.

Chacun documente sa propre tâche dans le dépôt, au fil de la journée : mesures et réglages pour la mise en service, fichier 3D et photos pour le porte-feutre, G-code commenté pour les initiales, captures de Kiri:Moto pour le fraisage.

## Matin : mettre la machine en service

| Tâche | Proposition | Section |
|---|---|---|
| Vérifier les déplacements et le sens des axes | G-code et logiciel, chef de projet | [Vérifier que la machine va où on lui dit](#vérifier-que-la-machine-va-où-on-lui-dit) |
| Modéliser et imprimer le porte-feutre | Mécanique et conception | [Fabriquer le porte-feutre](#fabriquer-le-porte-feutre) |
| Écrire le G-code des initiales | Électronique | [Écrire son premier G-code](#écrire-son-premier-g-code) |
| **Tous ensemble** : zéro pièce, carré à vide, puis initiales au feutre | Toute l'équipe | [Indiquer où se trouve la pièce](#indiquer-où-se-trouve-la-pièce) |

La machine se pilote depuis **[UGS](https://winder.github.io/ugs_website/)** (Universal G-code Sender), le logiciel d'envoi qui transmet le G-code à la carte.

### Vérifier que la machine va où on lui dit

Une machine à commande numérique ne mesure rien : elle envoie un nombre d'impulsions à ses moteurs et suppose que l'axe a parcouru la bonne distance. Si ce nombre est mal réglé, tout ce qu'elle fabrique est faux, sans qu'aucun message ne le signale.

Pour chaque axe :

1. placer un repère sur la partie mobile (un trait de feutre, un morceau de ruban adhésif) ;
2. demander un déplacement connu, par exemple 100 mm en X ;
3. mesurer le déplacement réel au réglet, ou mieux au pied à coulisse ;
4. si la mesure diffère, corriger le réglage de l'axe, puis recommencer la mesure.

![Pied à coulisse au 1/50 de millimètre](pied-a-coulisse.jpg){: style="max-width: 320px; display: block; margin: 0 auto;"}
*Un pied à coulisse mesure au vingtième ou au cinquantième de millimètre : bien assez pour vérifier un déplacement de 100 mm.*
{: .has-text-centered .is-size-7 }

La page [GRBL 1.1](/docs/references/software/grbl-1-1/#les-axes) donne le réglage en jeu et le calcul de correction. Noter dans le dépôt chaque mesure, chaque calcul et chaque valeur modifiée : c'est la preuve que la machine a été vérifiée.

{% include message.html title="Garder les anciennes valeurs" message="Avant de modifier un réglage, vérifier que la liste relevée lundi est bien dans le dépôt. En cas d'erreur, c'est la seule façon de revenir en arrière." status="is-warning" icon="fas fa-exclamation-triangle" %}

Sur la VEVOR 3018, c'est le plateau qui bouge en Y, pas l'outil : un déplacement positif peut sembler aller dans le mauvais sens. Faire un petit déplacement sur chaque axe et comparer avec le [repère de la machine](/docs/references/software/g-code/#le-repère-de-la-machine).

### Vérifier que les réglages correspondent à la machine

Un réglage peut être juste en lui-même et faux pour cette machine-ci : les cartes sont livrées avec des valeurs prévues pour plusieurs modèles. Relire la liste relevée lundi en se demandant, pour chaque réglage, s'il correspond à ce que la machine possède vraiment.

{% include message.html title="Attention aux limites matérielles" message="Le réglage `$21` active les **limites matérielles** : GRBL surveille les entrées des fins de course et arrête tout dès que l'une d'elles semble touchée. Sur une machine qui n'a pas de fins de course, ces entrées ne sont reliées à rien, et une simple perturbation électrique (le moteur de la broche en produit) peut être prise pour un contact. La machine s'arrête alors net au milieu d'un usinage, en `ALARM:1`, et perd sa position. Vérifier la valeur de `$21` sur la machine, décider en équipe de la corriger ou non, et justifier ce choix dans le dépôt. La page [GRBL 1.1](/docs/references/software/grbl-1-1/#fins-de-course-et-prise-dorigine) explique les réglages en jeu." status="is-warning" icon="fas fa-exclamation-triangle" %}

### Fabriquer le porte-feutre

La broche tient sa fraise dans une pince prévue pour des queues de quelques millimètres : un feutre ne s'y serre pas. Pour tracer les initiales, l'équipe dessine en 3D un **support qui fixe un feutre sur l'axe Z**, puis l'imprime.

Quelques questions à se poser avant de dessiner :

- où fixer le support, sans démonter la broche ?
- comment la pointe du feutre reste-t-elle bien verticale et dans l'axe ?
- que se passe-t-il si le feutre descend un peu trop bas : casse-t-il, ou peut-il reculer ?
- combien de temps dure l'impression ? Le support doit être prêt avant la fin de la matinée.

C'est un premier petit outil monté sur la machine, et un bon entraînement pour celui de la mission.

### Indiquer où se trouve la pièce

La machine n'a pas de capteur de fin de course : à la mise sous tension, elle ne sait pas où elle se trouve. C'est à l'équipe de lui indiquer l'origine de la pièce, le **zéro pièce** :

1. amener l'outil à la main au coin de la pièce choisi comme origine ;
2. descendre doucement en Z jusqu'à effleurer la surface (une feuille de papier glissée sous l'outil qui commence à frotter suffit comme repère) ;
3. déclarer cette position comme origine, avec le bouton « zéro » d'UGS ou la commande `G92 X0 Y0 Z0`.

Ce réglage se refait à chaque mise sous tension, chaque fois que la pièce bouge et chaque fois que l'outil change. Chaque membre de l'équipe le fait au moins une fois.

### Écrire son premier G-code

Avant de laisser un logiciel écrire le G-code, l'équipe l'écrit elle-même, à la main, pour comprendre ce que la machine reçoit :

1. **un carré**, en partant du [programme complet](/docs/references/software/g-code/#un-programme-complet) de la page G-code : le lire ligne par ligne, prévoir ce que fera la machine, puis le lancer **à vide**, l'outil relevé au-dessus de la pièce ;
2. **les initiales de l'équipe tracées au feutre** : cette fois, le programme est écrit sans modèle. Des lignes droites suffisent ; un arc (`G2`, `G3`) est un bonus. Le G-code peut être préparé pendant que la machine est en cours de réglage, et vérifié dans un visualiseur comme [NC Viewer](https://ncviewer.com/) avant d'être envoyé.

Avant chaque lancement, relire les [pièges classiques](/docs/references/software/g-code/#les-pièges-classiques) : une vitesse oubliée, un déplacement rapide qui traverse la pièce, une coordonnée hors de la zone de travail.

## Après-midi : fraiser une pièce en mousse

Écrire à la main un programme de plusieurs milliers de lignes n'aurait pas de sens. Pour une vraie pièce, le travail se fait en trois temps :

| Étape | Outil | Ce qui en sort |
|---|---|---|
| **CAO** : dessiner la pièce | Logiciel de dessin 3D | Un modèle 3D |
| **FAO** : calculer le chemin de la fraise | [Kiri:Moto](https://grid.space/kiri/), gratuit, dans le navigateur | Un fichier G-code |
| **Usinage** : exécuter le G-code | UGS et la machine | La pièce |

```mermaid!
flowchart LR
  A[Dessin 3D<br>CAO] -- modèle 3D --> B[Kiri:Moto<br>FAO]
  B -- fichier G-code --> C[UGS]
  C -- une ligne à la fois --> D[VEVOR 3018]
  D --> E[Pièce en mousse]
```

| Tâche | Proposition |
|---|---|
| Dessiner la pièce en 3D | Mécanique et conception |
| Préparer le chemin de la fraise dans Kiri:Moto, puis lire le G-code produit | G-code et logiciel |
| Préparer la machine : fraise montée, mousse fixée sur le plateau | Électronique, chef de projet |
| **Tous ensemble** : vérifications, zéro pièce, essai à vide, fraisage | Toute l'équipe |

Le logiciel de FAO a besoin de quelques informations pour calculer le chemin : le diamètre de la fraise, la vitesse d'avance, la profondeur enlevée à chaque passage. Ces choix sont à justifier dans le dépôt : dans la mousse, l'erreur pardonne, mais c'est le moment d'apprendre à les faire.

Avant de lancer le fraisage :

- **lire le G-code produit** par Kiri:Moto : retrouver l'en-tête, la mise en marche de la broche, le premier passage dans la matière, la fin ;
- vérifier que les coordonnées extrêmes restent dans la zone de travail ;
- faire le zéro pièce ;
- lancer une première fois **à vide**, outil relevé, broche coupée.

Pendant le fraisage : lunettes de protection, cheveux attachés, une main près de l'arrêt d'urgence, personne ne quitte la machine.

{% include message.html title="Le fraisage mousse est obligatoire" message="La pièce fraisée prouve que la machine est maîtrisée : réglages vérifiés, origine posée sur la pièce, passage du dessin au G-code. Une pièce ratée n'est pas un échec, à condition de comprendre pourquoi et de recommencer." status="is-info" icon="fas fa-lightbulb" %}

## Avant de partir

- [ ] Les déplacements des trois axes ont été mesurés, et les réglages corrigés si besoin. Mesures, calculs et valeurs sont dans le dépôt.
- [ ] Les réglages ont été relus un par un, et chaque modification (dont `$21`) est justifiée dans le dépôt.
- [ ] Le porte-feutre est dessiné et imprimé ; son fichier 3D est dans le dépôt.
- [ ] Chaque membre a posé le zéro pièce au moins une fois.
- [ ] Le G-code du carré et celui des initiales sont dans le dépôt, commentés, avec une photo du tracé.
- [ ] La pièce en mousse est fraisée. Le dessin, le fichier Kiri:Moto, le G-code et les photos sont dans le dépôt.
- [ ] Chaque membre a complété son journal de bord.

---

Photo : pied à coulisse, [ArtMechanic](https://commons.wikimedia.org/wiki/File:Messschieber.jpg), CC BY-SA 3.0.
{: .is-size-7 .has-text-grey }
