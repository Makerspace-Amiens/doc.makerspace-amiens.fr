---
layout: documentation
hide_hero: true
component_toc: true
doc_header: true

title: GRBL 1.1
subtitle: Le firmware qui exécute le G-code des petites CNC
description: Ce que fait GRBL, comment dialoguer avec lui, ses réglages, ses états, ses erreurs et alarmes courantes.
author: Adrien Bracq

manufacturer:
  - name: GRBL
    link: "https://github.com/gnea/grbl"

todo: 60
---

## Présentation

**GRBL** est un **firmware** open source : le programme qui tourne sur la carte électronique d'une machine à commande numérique. Il reçoit du [G-code](/docs/references/software/g-code/), le comprend, et le transforme en impulsions envoyées aux moteurs pas à pas, en tenant compte des accélérations pour que les mouvements restent fluides.

Écrit à l'origine pour l'Arduino Uno, GRBL équipe aujourd'hui la plupart des petites fraiseuses CNC, des graveuses laser et des traceurs. La version de référence est la **1.1**. Les cartes 32 bits, comme celle de la [VEVOR 3018](/docs/references/machines/vevor-3018/), exécutent des firmwares compatibles GRBL 1.1 : mêmes commandes, mêmes réglages.

## La place de GRBL dans la chaîne

```mermaid!
flowchart LR
  A[Logiciel d'envoi<br>UGS, gSender, Candle] -- "G-code, commandes $" --> B[Carte de la machine<br>GRBL]
  B -- "ok, error, état" --> A
  B -- impulsions --> C[Drivers et moteurs X Y Z]
  B -- PWM --> D[Broche]
```

GRBL n'a ni écran ni bouton : il ne fait qu'exécuter ce qu'il reçoit par la liaison série (USB). Le **logiciel d'envoi** sur l'ordinateur sert d'interface : il envoie les lignes du programme, affiche la position de l'outil et donne accès à une **console** pour taper des commandes directement.

## Dialoguer avec GRBL

Dans la console du logiciel d'envoi, trois types de messages s'envoient à GRBL.

### Une ligne de G-code

GRBL répond `ok` si la ligne est acceptée, ou `error:N` si elle ne l'est pas (voir [Erreurs et alarmes](#erreurs-et-alarmes)).

```text
G0 X10      envoyé par l'ordinateur
ok          réponse de GRBL
```

### Une commande système, qui commence par `$`

| Commande | Rôle |
|---|---|
| `$$` | Affiche tous les réglages |
| `$100=800` | Modifie un réglage (ici le n° 100) |
| `$I` | Affiche la version du firmware |
| `$G` | Affiche les commandes modales actives (`G90`, `G21`, `M5`...) |
| `$#` | Affiche les origines enregistrées (`G54`, `G92`...) |
| `$X` | Déverrouille la machine après une alarme |
| `$H` | Lance la prise d'origine (demande des fins de course) |
| `$J=G91 X10 F500` | Déplacement manuel (*jog*), interrompable à tout moment |
| `$C` | Mode test : GRBL vérifie le programme sans bouger. Renvoyer `$C` pour en sortir |

### Une commande temps réel, d'un seul caractère

Elles agissent immédiatement, même au milieu d'un programme :

| Caractère | Rôle |
|---|---|
| `?` | Demande l'état et la position actuels |
| `!` | Pause (*feed hold*) : la machine ralentit et s'arrête proprement |
| `~` | Reprise après une pause |
| <kbd>Ctrl</kbd> + <kbd>X</kbd> | Réinitialisation : arrêt immédiat de tout |

Les logiciels d'envoi placent ces commandes derrière leurs boutons Pause, Reprise et Arrêt.

## Les états de la machine

GRBL est toujours dans un état, affiché par le logiciel d'envoi et renvoyé par `?` :

```text
<Idle|MPos:10.000,0.000,5.000|FS:0,0>
```

| État | Signification |
|---|---|
| `Idle` | Au repos, prête à recevoir une commande |
| `Run` | Exécute un programme |
| `Jog` | Exécute un déplacement manuel |
| `Hold` | En pause, attend une reprise (`~`) |
| `Alarm` | Verrouillée après un problème : refuse tout mouvement jusqu'à `$X` ou `$H` |
| `Check` | En mode test (`$C`) |
| `Home` | En cours de prise d'origine |

`MPos` donne la position en **coordonnées machine**. Selon le réglage `$10`, GRBL renvoie plutôt `WPos`, la position par rapport à l'origine de la pièce. `FS` donne la vitesse d'avance et la vitesse de broche en cours.

## Les réglages

`$$` affiche une liste de réglages numérotés, enregistrés dans la carte et conservés hors tension. **Les relever avant toute modification** : en cas d'erreur, c'est la seule façon de revenir en arrière.

### Les axes

| Réglage | Signification | Unité |
|---|---|---|
| `$100`, `$101`, `$102` | Pas par millimètre des axes X, Y, Z | pas/mm |
| `$110`, `$111`, `$112` | Vitesse maximale des axes | mm/min |
| `$120`, `$121`, `$122` | Accélération des axes | mm/s² |
| `$130`, `$131`, `$132` | Course maximale des axes | mm |

Le **nombre de pas par millimètre** dit à GRBL combien d'impulsions envoyer au moteur pour déplacer l'axe de 1 mm. Il dépend du moteur et de la transmission :

$$
\text{pas/mm} = \frac{\text{pas par tour du moteur} \times \text{micro-pas}}{\text{déplacement par tour (mm)}}
$$

Par exemple, un moteur de 200 pas par tour, piloté en 16 micro-pas, qui entraîne une vis avançant de 4 mm par tour : 200 × 16 / 4 = **800 pas/mm**.

Pour vérifier ce réglage, demander un déplacement de 100 mm et mesurer le déplacement réel (au réglet ou au pied à coulisse). Si la mesure diffère, corriger :

$$
\text{nouvelle valeur} = \text{valeur actuelle} \times \frac{\text{distance demandée}}{\text{distance mesurée}}
$$

### Fins de course et prise d'origine

| Réglage | Signification |
|---|---|
| `$20` | Limites logicielles : GRBL refuse un mouvement qui sortirait de la course (`$130` à `$132`) |
| `$21` | Limites matérielles : arrêt d'urgence si une fin de course est touchée |
| `$22` | Prise d'origine (`$H`) activée |
| `$23` | Sens de la prise d'origine, axe par axe |
| `$27` | Distance de dégagement après la prise d'origine |

Ces réglages vont ensemble. Sans fins de course, comme sur la VEVOR 3018 :

- `$22` doit rester à 0, sinon GRBL démarre en alarme et réclame un `$H` impossible ;
- `$21` est à mettre à 0 : les entrées des fins de course, reliées à rien, peuvent capter une perturbation électrique et déclencher une `ALARM:1` en plein travail ;
- `$20` ne sert à rien : sans prise d'origine, GRBL ne sait pas où se trouve la machine, donc pas où sont ses limites ;
- l'origine se pose à la main (déplacement manuel puis `G92` ou bouton « zéro » du logiciel), à chaque mise sous tension.

### La broche

| Réglage | Signification |
|---|---|
| `$30` | Valeur de `S` qui correspond à la vitesse maximale de la broche |
| `$31` | Valeur de `S` minimale |
| `$32` | Mode laser (1) ou fraiseuse (0) |

En **mode laser**, GRBL ne s'arrête pas pour démarrer ou régler la broche, et coupe sa sortie pendant les déplacements rapides `G0` : adapté à un laser, pas à une fraise. Sur une fraiseuse, `$32` reste à 0.

### Autres réglages utiles

| Réglage | Signification |
|---|---|
| `$3` | Inversion du sens des axes : corrige un axe qui part à l'envers |
| `$10` | Contenu du rapport d'état (`MPos` ou `WPos`) |
| `$13` | Rapports en pouces (1) ou en millimètres (0) |

## Erreurs et alarmes

Une **erreur** (`error:N`) concerne une ligne : GRBL la refuse et continue. Une **alarme** (`ALARM:N`) concerne la machine : GRBL se verrouille et refuse tout mouvement jusqu'à `$X`.

| Message | Cause | Que faire |
|---|---|---|
| `error:9` | Commande envoyée pendant une alarme | Comprendre l'alarme, puis `$X` |
| `error:20` | Commande G-code inconnue de GRBL | Vérifier la ligne : le G-code vient peut-être d'un autre type de machine |
| `error:22` | `G1` sans vitesse `F` définie | Ajouter `F` au premier `G1` |
| `ALARM:1` | Fin de course touchée | Dégager l'axe, puis `$X` |
| `ALARM:2` | Mouvement hors de la course (limites logicielles) | Vérifier l'origine et les coordonnées du programme |
| `ALARM:3` | Réinitialisation pendant un mouvement : la position n'est plus sûre | `$X`, puis reposer l'origine |
| `ALARM:9` | Prise d'origine échouée (fin de course non trouvée) | Vérifier `$22` et le câblage des fins de course |

La liste complète est dans la [documentation de GRBL 1.1](https://github.com/gnea/grbl/wiki/Grbl-v1.1-Interface).

## Ressources

- [Dépôt officiel de GRBL](https://github.com/gnea/grbl)
- [Réglages de GRBL 1.1, expliqués un par un](https://github.com/gnea/grbl/wiki/Grbl-v1.1-Configuration)
- [Commandes de GRBL 1.1](https://github.com/gnea/grbl/wiki/Grbl-v1.1-Commands)
- [Erreurs, alarmes et rapports d'état](https://github.com/gnea/grbl/wiki/Grbl-v1.1-Interface)
