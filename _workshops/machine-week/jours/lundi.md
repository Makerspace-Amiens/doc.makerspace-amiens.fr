---
layout: documentation
hide_hero: true
component_toc: true
doc_header: true

title: "Lundi : découvrir"
subtitle: Le MakerSpace, la machine et le dépôt de l'équipe
description: La feuille de route du lundi, découverte du MakerSpace le matin, audit de la fraiseuse et création du dépôt l'après-midi.
author: Adrien Bracq

todo: 40
---

## La journée en bref

| Créneau | Activité | À la fin |
|---|---|---|
| **Matin** | Visite du MakerSpace, formations express | Les machines utiles dans la semaine sont accessibles à l'équipe |
| **Après-midi** | Répartition des rôles, création du dépôt, audit de la fraiseuse | La machine est connue et décrite dans le dépôt |

Le lundi ne produit encore rien de visible, mais tout le reste de la semaine en dépend : une équipe qui connaît mal sa machine perdra son mardi à la découvrir.

## Matin : découvrir le MakerSpace

L'outil de la mission sera fabriqué ici, mercredi, avec les machines du MakerSpace. La matinée sert à savoir ce qui existe et à pouvoir s'en servir :

- **visite** du MakerSpace : où se trouvent les machines, le matériel, les consommables ;
- **formations express** aux machines utiles pour fabriquer un outil : impression 3D, découpe laser, poste d'électronique.

Une machine du MakerSpace ne s'utilise qu'après sa formation. Noter dans le journal de bord les formations suivies par chacun : l'équipe saura mercredi qui peut lancer quoi.

## Début d'après-midi : se répartir le travail

À quatre ou cinq autour d'une seule machine, la plupart attendent pendant qu'un seul agit. L'après-midi commence donc par la **répartition des rôles** pour la semaine (voir [les rôles](/workshops/machine-week/syllabus/#les-équipes-et-les-rôles)), puis chacun prend une partie de l'audit :

| Tâche | Proposition | Section |
|---|---|---|
| Créer le dépôt, y donner accès à chacun | Chef de projet | [Créer le dépôt](#créer-le-dépôt) |
| Auditer la mécanique | Mécanique et conception | [La mécanique](#la-mécanique-machine-hors-tension) |
| Auditer l'électronique | Électronique | [L'électronique](#lélectronique) |
| Relever le firmware et les réglages | G-code et logiciel | [Le firmware et les réglages](#le-firmware-et-les-réglages) |
| **Tous ensemble** : le bilan de l'audit | Toute l'équipe | [Le bilan](#le-bilan) |

```mermaid!
flowchart LR
  R[Répartition<br>des rôles] --> D[Créer le dépôt]
  R --> M[Audit<br>mécanique]
  R --> E[Audit<br>électronique]
  R --> F[Firmware<br>et réglages]
  D --> B[Bilan<br>en équipe]
  M --> B
  E --> B
  F --> B
```

Le tableau est une proposition, que l'équipe peut adapter. Chacun documente sa partie dans le dépôt, au fur et à mesure : photos, mesures, relevés, explications.

### Créer le dépôt

Le dépôt GitHub de l'équipe se crée à partir du template du MakerSpace (voir [Créer son repo depuis le template](/workshops/methodologie-de-projet/tutorials/creer-repo-template/)). Il doit être prêt au plus vite : c'est là que chacun range sa partie de l'audit. Chaque membre y ouvre son [journal de bord](/workshops/methodologie-de-projet/tutorials/journal-de-bord/).

Une fois le dépôt créé, le chef de projet prépare le planning de l'équipe pour mardi.

## Après-midi : auditer la machine

Auditer une machine, c'est faire son état des lieux avant de s'en servir : de quoi elle est faite, comment elle est commandée, dans quel état elle se trouve. Chaque équipe audite **sa** machine : les cinq fraiseuses sont du même modèle, mais pas forcément dans le même état.

La mécanique s'audite machine hors tension, le firmware machine sous tension : se coordonner pour ne pas se gêner.

### La mécanique, machine hors tension

- Repérer les trois axes et leur sens : qu'est-ce qui bouge quand l'outil avance en X, en Y, en Z ?
- Identifier ce qui transmet le mouvement (vis, guidages) et les moteurs.
- Chercher le jeu : un axe qui bouge à la main alors qu'il ne devrait pas, une vis desserrée, une courroie ou un accouplement qui patine.
- Mesurer la zone de travail réellement disponible, en particulier la course en Z.

### L'électronique

- Photographier la carte de commande et identifier ses connecteurs : ce qui est branché, ce qui ne l'est pas. La [fiche de la VEVOR 3018](/docs/references/machines/vevor-3018/#carte-de-commande) aide à les reconnaître.
- Repérer l'alimentation, la broche, les moteurs, les entrées prévues pour des capteurs.

![Carte de commande d'une VEVOR 3018 dans son boîtier, câbles des moteurs branchés en haut](/docs/references/machines/vevor-3018/carte-commande.jpg)
*La carte de commande d'une des fraiseuses du MakerSpace. Celle de chaque machine est à photographier et à décrire.*
{: .has-text-centered .is-size-7 }

### Le firmware et les réglages

Une fois la machine reliée à l'ordinateur par **[UGS](https://winder.github.io/ugs_website/)** (Universal G-code Sender), le logiciel d'envoi :

- relever la version du firmware avec la commande `$I` ;
- relever la **liste complète des réglages** avec `$$` et la copier dans le dépôt ;
- pour chaque réglage important, écrire ce qu'il veut dire : combien d'impulsions le moteur reçoit pour avancer de 1 mm, à quelle vitesse et avec quelle accélération chaque axe peut se déplacer, quelle distance il peut parcourir. La page [GRBL 1.1](/docs/references/software/grbl-1-1/#les-réglages) aide à les lire.

Ne rien modifier aujourd'hui : les réglages sont vérifiés et corrigés mardi.

### Le bilan

En fin d'après-midi, l'équipe se regroupe : chacun présente sa partie de l'audit aux autres, puis l'équipe dresse ensemble une liste de ce qui fonctionne, de ce qui est douteux et de ce qui manque. Tout le monde connaît ainsi la machine entière, pas seulement sa partie. Ce bilan est la première page de la documentation de l'équipe.

## Avant de partir

- [ ] Chaque membre a suivi les formations dont il aura besoin.
- [ ] Les rôles sont répartis.
- [ ] L'audit de la machine est dans le dépôt : mécanique, électronique, version du firmware, liste des réglages, bilan.
- [ ] Le dépôt est créé, chaque membre y a accès.
- [ ] Le planning de mardi est prêt.
- [ ] Chaque membre a écrit la première entrée de son journal de bord.

---

Photo : Adrien Bracq, MakerSpace UniLaSalle Amiens.
{: .is-size-7 .has-text-grey }
