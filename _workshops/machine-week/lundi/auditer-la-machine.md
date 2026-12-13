---
layout: documentation
hide_hero: true
component_toc: true
doc_header: true

title: Auditer la machine
subtitle: Savoir ce qu'on a entre les mains avant de s'en servir
description: Lundi après-midi, en équipe. Faire l'état des lieux de sa fraiseuse VEVOR 3018 (mécanique, électronique, firmware et réglages), le documenter dans le dépôt, puis en dresser le bilan ensemble.
author: Adrien Bracq

time: 2
difficulty: 1
todo: 80

prerequisites:
  - label: Rôles répartis dans l'équipe
    link: /workshops/machine-week/lundi/equipe-et-roles/
softwares:
  - label: UGS (Universal G-code Sender)
    link: /docs/references/software/ugs/
hardwares:
  - label: Fraiseuse VEVOR 3018
    link: /docs/references/machines/vevor-3018/
---

## Objectif

Avant de régler une machine, et à plus forte raison avant de la modifier, il faut savoir ce que l'on a entre les mains : de quoi elle est constituée, comment elle est commandée, dans quel état elle se trouve. C'est l'objet de l'audit. Les cinq fraiseuses sont du même modèle, mais leur état peut varier de l'une à l'autre : chaque équipe audite **la sienne**.

Ce travail conditionne la suite de la semaine. Mardi, vous corrigerez les réglages de la machine : sans relevé de départ, impossible de savoir ce qui a changé ni de revenir en arrière. L'audit constitue aussi la **première page de la documentation** de l'équipe.

Chacun prend en charge une partie, selon la répartition décidée en début d'après-midi. La mécanique s'examine machine **hors tension**, le firmware machine **sous tension** : organisez-vous pour ne pas vous gêner. Chacun documente sa partie dans le dépôt au fur et à mesure (photos, mesures, relevés, explications).

```mermaid!
flowchart LR
  M[Audit<br>mécanique] --> B[Bilan<br>en équipe]
  E[Audit<br>électronique] --> B
  F[Firmware<br>et réglages] --> B
  D[Dépôt créé] --> B
```

## La mécanique, machine hors tension

- Repérer les trois axes et leur sens : qu'est-ce qui bouge quand l'outil avance en X, en Y, en Z ?
- Identifier ce qui transmet le mouvement (vis, guidages) et les moteurs.
- Chercher le jeu : un axe qui bouge à la main alors qu'il ne devrait pas, une vis desserrée, un accouplement qui patine.
- Mesurer la zone de travail réellement disponible, en particulier la **course en Z**.

## L'électronique

- Photographier la carte de commande et identifier ses connecteurs : ce qui est branché, ce qui ne l'est pas. La [fiche de la VEVOR 3018](/docs/references/machines/vevor-3018/#carte-de-commande) aide à les reconnaître.
- Repérer l'alimentation, la broche, les moteurs, les entrées prévues pour des capteurs.

![Carte de commande d'une VEVOR 3018 dans son boîtier, câbles des moteurs branchés en haut](/docs/references/machines/vevor-3018/carte-commande.jpg)
*La carte de commande d'une des fraiseuses du MakerSpace. Celle de chaque machine est à photographier et à décrire.*
{: .has-text-centered .is-size-7 }

## Le firmware et les réglages

Une fois la machine reliée à l'ordinateur par **[UGS](/docs/references/software/ugs/)** (Universal G-code Sender), le logiciel d'envoi :

- relever la version du firmware avec la commande `$I` ;
- relever la **liste complète des réglages** avec `$$` et la copier dans le dépôt ;
- pour chaque réglage important, écrire ce qu'il veut dire : combien d'impulsions le moteur reçoit pour avancer de 1 mm, à quelle vitesse et avec quelle accélération chaque axe peut se déplacer, quelle distance il peut parcourir. La page [GRBL 1.1](/docs/references/software/grbl-1-1/#les-réglages) aide à les lire.

{% include message.html title="Ne rien modifier aujourd'hui" message="Les réglages sont vérifiés et corrigés mardi. La liste relevée aujourd'hui est la seule façon de revenir en arrière en cas d'erreur : elle doit être dans le dépôt avant de partir." status="is-warning" icon="fas fa-exclamation-triangle" %}

## Le bilan

En fin d'après-midi, l'équipe se réunit : chacun présente sa partie aux autres, puis l'équipe établit ensemble la liste de ce qui **fonctionne**, de ce qui **pose question** (un jeu suspect, un réglage incompris, un connecteur inconnu) et de ce qui **manque**. Chacun connaît ainsi la machine dans son ensemble, et pas seulement la partie qu'il a examinée.

## Avant de partir

- [ ] Le dépôt est créé, chaque membre y a accès, les rôles sont dans `equipe.md`.
- [ ] Les photos et relevés des exercices du matin sont dans le dépôt.
- [ ] L'audit est dans le dépôt : mécanique, électronique, version du firmware, liste des réglages, bilan.
- [ ] L'équipe a préparé son planning de mardi : qui fait quoi dès le matin.
- [ ] La première page du journal de bord de l'équipe est écrite.

---

Photo : Adrien Bracq, MakerSpace UniLaSalle Amiens.
{: .is-size-7 .has-text-grey }
