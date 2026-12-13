---
layout: documentation
hide_hero: true
component_toc: true
doc_header: true

title: Fraiser la pièce en mousse
subtitle: "Toute l'équipe : l'étape qui valide la maîtrise de la machine"
description: Mardi après-midi, toute l'équipe autour de la machine. Monter la fraise et fixer la mousse, poser le zéro pièce, essayer le G-code à vide, puis fraiser la pièce en sécurité.
author: Adrien Bracq

time: 2
difficulty: 2
todo: 70

prerequisites:
  - label: Le G-code de la pièce, produit et relu (étape 16)
    link: /workshops/machine-week/mardi/preparer-g-code-kiri/
  - label: Savoir poser le zéro pièce (étape 14)
    link: /workshops/machine-week/mardi/zero-piece-et-trace/
softwares:
  - label: UGS (Universal G-code Sender)
    link: /docs/references/software/ugs/
hardwares:
  - label: Fraiseuse VEVOR 3018, la fraise et le bloc de mousse
    link: /docs/references/machines/vevor-3018/
  - label: Lunettes de protection
    link: ""
---

## Objectif

La pièce fraisée prouve que la machine est maîtrisée : réglages vérifiés, origine posée sur la pièce, passage du dessin au G-code. C'est le **point de passage obligé** de la semaine : aucune équipe ne passe à la suite sans avoir fraisé sa pièce en mousse.

Toute l'équipe se retrouve autour de la machine. Une pièce ratée n'est pas un échec, à condition de comprendre pourquoi et de recommencer.

{% include message.html title="Sécurité" message="Une fraise qui tourne ne fait pas la différence entre de la mousse et un doigt. Pendant le fraisage : lunettes de protection, cheveux attachés, pas de mains dans la zone de travail, une main près de l'arrêt d'urgence, et personne ne quitte la machine." status="is-danger" icon="fas fa-exclamation-triangle" %}

## Étapes

{% include step-tuto.html
  greyBackground=true
  title="Étape 1 : Préparer la machine"
  content="Machine hors tension, **retirez le porte-feutre**. Montez la fraise dans la pince de la broche, en la serrant fermement, et vérifiez le diamètre déclaré dans Kiri:Moto.

Fixez le bloc de mousse à plat sur le plateau, par exemple au ruban adhésif double face : la fraise exerce un effort latéral, et un bloc qui bouge en cours d'usinage est perdu." %}

{% include step-tuto.html
  greyBackground=true
  title="Étape 2 : Poser le zéro pièce"
  content="Posez le zéro **à l'endroit exact choisi par Kiri:Moto** (coin ou centre, dessus du brut), repéré à l'étape 16. Pour le Z, une feuille de papier glissée entre la fraise et la mousse sert de repère : descendez par petits pas jusqu'à ce qu'elle commence à frotter." %}

{% include step-tuto.html
  greyBackground=true
  title="Étape 3 : Essayer à vide"
  content="Remontez l'outil de la profondeur de la pièce plus 5 mm (25 mm pour une pièce de 20 mm de profondeur), et reposez le zéro en Z à cette hauteur. La course en Z n'est que de 40 mm : vérifiez avant que l'outil peut monter jusque-là. Machine hors tension, débranchez la broche, puis lancez le programme : la fraise, immobile, parcourt toute la pièce dans l'air. Vérifiez qu'elle reste au-dessus du brut, qu'elle ne s'approche d'aucune pièce de la machine et qu'aucun axe n'arrive en butée.

Si quelque chose surprend, arrêtez, comprenez, corrigez : c'est précisément le rôle de cet essai." %}

{% include step-tuto.html
  greyBackground=true
  title="Étape 4 : Fraiser"
  content="Machine hors tension, rebranchez la broche. Reposez le zéro en Z sur la mousse, puis lancez le programme. Pendant l'usinage, observez et notez : le bruit de la coupe, la forme des copeaux, la tenue du bloc, le temps total. Ces observations justifieront ou corrigeront les paramètres choisis.

En cas de problème, la pause d'UGS arrête la machine proprement ; l'arrêt d'urgence est réservé au danger." %}

{% include step-tuto.html
  greyBackground=true
  title="Étape 5 : Contrôler et documenter"
  content="Mesurez la pièce au pied à coulisse et comparez-la au dessin. Placez dans le dépôt les photos de la pièce, le G-code exécuté et vos observations ; si la pièce est ratée, expliquez pourquoi, puis recommencez. Aspirez enfin les copeaux de mousse : la machine doit être propre pour le lendemain." %}

## Critères de validation

À présenter à l'encadrant :

- [ ] La pièce en mousse est fraisée à partir du dessin de l'équipe et du G-code de Kiri:Moto.
- [ ] L'essai à vide a été fait avant le fraisage.
- [ ] Les écarts entre la pièce et le dessin sont mesurés et expliqués.

## Avant de partir

- [ ] Les mesures des axes, les calculs et les réglages modifiés sont dans le dépôt, chaque modification justifiée.
- [ ] Le porte-feutre est dans le dépôt : fichier 3D, photo, choix de conception.
- [ ] Chaque membre a posé le zéro pièce au moins une fois.
- [ ] Le G-code du carré et celui des initiales sont dans le dépôt, commentés, avec une photo du tracé.
- [ ] La pièce en mousse est fraisée : dessin, réglages de Kiri:Moto, G-code et photos sont dans le dépôt.
- [ ] Le journal de bord de l'équipe est à jour.
- [ ] La machine est propre et hors tension.
