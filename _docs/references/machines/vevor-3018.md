---
layout: documentation
hide_hero: true
component_toc: true
doc_header: true
type: equipment

title: VEVOR 3018
subtitle: Fraiseuse CNC de bureau
description: Petite fraiseuse CNC 3 axes sous GRBL 1.1, pour l'usinage de mousse, de bois tendre et de plastiques, et pour apprendre le G-code.
author: Adrien Bracq

manufacturer:
  - name: VEVOR
    link: "https://www.vevor.com/wood-engraving-machine-c_11142/vevor-cnc-router-machine-3018-pro-engraver-with-grbl-offline-controller-diy-p_010663747241"

working_area: 300 x 180 x 40 mm
access_level: 1

todo: 40
---

{% include safety-banner.html machine="VEVOR 3018" link="/workshops/certification-securite/modules/cnc/" %}

## Présentation

La VEVOR 3018 est une fraiseuse CNC 3 axes de bureau, à portique. Une broche porte une fraise qui enlève de la matière, pendant que trois moteurs pas à pas déplacent l'outil en X, Y et Z. La machine exécute du **G-code** interprété par le firmware **GRBL 1.1**, envoyé depuis un ordinateur en USB ou lu sur une carte SD par le contrôleur hors ligne.

Le MakerSpace en possède cinq. Elles servent surtout à apprendre le fonctionnement d'une machine à commande numérique (réglages, G-code, chaîne CAO, FAO, G-code) et à usiner des pièces simples dans des matériaux tendres. Leur architecture ouverte permet aussi de les détourner : un outil monté sur l'axe Z et commandé depuis le G-code remplace la broche (voir l'atelier [Machine Week](/workshops/machine-week/)).

## Caractéristiques techniques

| Paramètre | Valeur |
|---|---|
| Type | Fraiseuse CNC 3 axes à portique, plateau mobile en Y |
| Zone de travail | 300 x 180 x 40 mm (certaines annonces donnent 45 mm en Z) |
| Broche | 60 W, environ 11 700 tr/min à vide, pince ER11 |
| Commande de la broche | PWM, par `M3 S...` et `M5` |
| Carte de commande | Firmware [GRBL 1.1h](/docs/references/software/grbl-1-1/) |
| Connexion | USB |
| Contrôleur hors ligne | Écran 2,4", lecture de G-code sur carte SD |
| Alimentation | Bloc secteur 24 V (entrée 100 à 240 V, 50/60 Hz) |
| Fins de course | Aucune (connecteurs présents sur la carte) |
| Sonde de hauteur Z | Aucune (connecteur `PROBE` présent sur la carte) |
| Capot | Aucun |

## Carte de commande

La carte est logée dans un boîtier bleu à l'arrière de la machine, refroidie par un ventilateur 12 V.

![Carte de commande de la VEVOR 3018 dans son boîtier, câbles des moteurs branchés en haut](vevor-3018/carte-commande.jpg)
{: .caption}

**Bord supérieur** : bornier à vis vert (alimentation et broche), connecteurs des moteurs pas à pas (sérigraphiés `X`, `Y1` et `Z/Y2`), puis un connecteur 3 broches `PWM - 12V +` prévu pour un module laser.

![Connecteurs du bord inférieur de la carte : POWER, RST, PROBE, RUN, HOLD, fins de course et OFFLINE](vevor-3018/carte-connecteurs-bas.jpg)
{: .caption}

**Bord inférieur** :

| Connecteur | Rôle |
|---|---|
| `POWER` | Bouton de mise sous tension de la carte |
| `RST` | Réinitialisation (entrée pour un bouton) |
| `PROBE` | Sonde de hauteur Z |
| `RUN` | Reprise du programme (cycle start) |
| `HOLD` | Pause du programme (feed hold) |
| `X-Limit`, `Y-Limit`, `Z-Limit` | Fins de course, deux connecteurs par axe |
| `OFFLINE` | Nappe vers le contrôleur hors ligne |

**Côté droit** : connecteur du ventilateur (branché), sortie `OUT 12V` (12 V permanent), connecteur pour servomoteur (« Steering Engine » sur la documentation du fabricant, inutilisé : le GRBL 1.1h installé ne pilote pas de servo) et bouton de réinitialisation.

Sur les machines du MakerSpace, seuls les moteurs, la broche, le ventilateur et le contrôleur hors ligne sont branchés.

## Possibilités et limitations

### Possibilités

- Usinage de mousse, de bois tendre, de MDF, de contreplaqué fin et de plastiques usinables.
- Gravure de plaques et de circuits imprimés simples.
- Pilotage direct en G-code, avec un firmware ouvert et documenté.
- Sortie broche en 24 V, commandée en PWM par `M3` / `M5` : elle peut piloter un autre actionneur 24 V (pompe, électrovanne) à la place de la broche, sans modifier le firmware.
- Connecteur `PWM - 12V +` : son signal suit aussi `M3` / `M5`. À travers un module MOSFET, il commande un actionneur 12 V (essai concluant au MakerSpace avec une pompe 12 V).

### Limitations

- **Course Z de 40 mm** : pièces et outils doivent rester bas.
- **Pas de fins de course** : pas de prise d'origine automatique (`$H`). L'origine se fixe à la main à chaque mise sous tension, et rien n'arrête un axe qui arrive en butée.
- **Structure légère** : passes de faible profondeur, matériaux tendres uniquement. Métaux non autorisés.
- **Pas de capot** : copeaux et poussières sont projetés autour de la machine.
- **Pas de module laser** : le connecteur `PWM - 12V +` ne doit jamais recevoir de laser au MakerSpace.

## Utilisation au MakerSpace

- Accès **encadré**, après la formation à la sécurité CNC.
- Lunettes de protection, cheveux attachés, pas de vêtements amples ; ne jamais laisser la machine travailler sans surveillance.
- Tester tout nouveau G-code à vide (outil relevé, broche coupée) avant de l'exécuter.
- Après usage : aspirer les copeaux, ranger les fraises, mettre hors tension.

## Logiciels

Au MakerSpace, les machines se pilotent avec [UGS](https://winder.github.io/ugs_website/) (Universal G-code Sender). GRBL 1.1 accepte aussi les autres logiciels d'envoi compatibles : gSender, Candle ou Easel.

## Ressources

- [Fiche produit VEVOR 3018 Pro](https://www.vevor.com/wood-engraving-machine-c_11142/vevor-cnc-router-machine-3018-pro-engraver-with-grbl-offline-controller-diy-p_010663747241)
- [VEVOR 3018 60W dans Easel](https://easel.com/partners/machines/vevor-3018-60w)
- [Documentation de GRBL 1.1](https://github.com/gnea/grbl/wiki)

---

Photos : Adrien Bracq, MakerSpace UniLaSalle Amiens.
{: .is-size-7 .has-text-grey }
