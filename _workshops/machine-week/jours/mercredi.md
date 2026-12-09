---
layout: documentation
hide_hero: true
component_toc: true
doc_header: true

title: "Mercredi : concevoir et fabriquer"
subtitle: Choisir sa mission, dessiner son outil, écrire son programme
description: La feuille de route du mercredi, choix de la mission et cahier des charges le matin, fabrication de l'outil et programme Python l'après-midi.
author: Adrien Bracq

todo: 40
---

## La journée en bref

| Créneau | Activité | À la fin |
|---|---|---|
| **Matin** | Choix de la mission, mini cahier des charges, croquis de l'outil | L'équipe sait ce que sa machine doit faire, et avec quoi |
| **Après-midi** | Dessin et fabrication de l'outil, programme Python, premiers essais au feutre | L'outil est lancé en fabrication, le programme produit du G-code |

C'est la journée la plus chargée de la semaine. Jeudi et vendredi ne durent qu'une matinée chacun : ce qui n'est pas lancé ce soir aura du mal à être prêt pour la démo.

## Matin : choisir sa mission

### Choisir

L'équipe choisit l'une des cinq [missions](/workshops/machine-week/missions/), avec l'encadrant ; chaque équipe a une mission différente. Toutes reposent sur le même principe : la fraise est remplacée par un outil conçu par l'équipe, la machine l'amène à des endroits précis, et le G-code lui dit quoi faire une fois sur place.

Pour choisir, l'équipe a tout intérêt à se demander ce qu'elle est capable de finir en une journée et demie, plutôt que ce qui serait le plus impressionnant. Une mission simple qui marche vaut mieux qu'une mission ambitieuse à moitié montée.

### Écrire le mini cahier des charges

Une page suffit. Elle répond à quelques questions, avec des chiffres chaque fois que c'est possible :

- que doit faire la machine, exactement ?
- à combien d'endroits, et comment ces endroits sont-ils disposés ?
- avec quelle précision ?
- dans quel ordre, avec quelles pauses ?
- comment savoir, vendredi, que la mission est réussie ?

La dernière question est la plus importante : elle donne le critère de réussite de la démo. Le cahier des charges doit aussi tenir compte des limites de la machine (voir [la machine et ses limites](/workshops/machine-week/syllabus/#la-machine-et-ses-limites)) : 40 mm de course en Z, une surface de 30 × 18 cm, aucune fin de course.

### Esquisser l'outil

Avant de dessiner en 3D, quelques croquis à la main permettent de comparer plusieurs idées en quelques minutes. Pour chacune, vérifier :

- comment l'outil se fixe sur l'axe Z (le porte-feutre de mardi est un bon point de départ) ;
- s'il tient dans la course en Z, outil relevé comme outil abaissé ;
- s'il a besoin d'être mis en marche et arrêté, et dans ce cas s'il fonctionne en 12 V ;
- combien de temps sa fabrication va prendre.

### Se répartir le travail

Une fois la mission et l'outil choisis, l'équipe se sépare jusqu'au soir :

| Tâche | Proposition | Section |
|---|---|---|
| Dessiner l'outil en 3D et lancer sa fabrication | Mécanique et conception | [Dessiner et fabriquer l'outil](#dessiner-et-fabriquer-loutil) |
| Choisir l'actionneur, vérifier sa tension et son courant, souder sa diode | Électronique | [Prévoir la commande de l'outil](#prévoir-la-commande-de-loutil) |
| Écrire le programme Python qui produit le G-code | G-code et logiciel | [Écrire le programme](#écrire-le-programme) |
| Planning jusqu'à vendredi, liste du matériel, points d'équipe | Chef de projet | |
| **Tous ensemble** : essai du programme au feutre | Toute l'équipe | [Essayer au feutre](#essayer-au-feutre) |

Chacun documente sa tâche dans le dépôt au fil de la journée : le cahier des charges et les croquis pour tous, les fichiers 3D, les caractéristiques de l'actionneur et ses mesures, le programme commenté.

## Après-midi : fabriquer et programmer

### Dessiner et fabriquer l'outil

Le dessin 3D part du croquis retenu le matin. Quelques conseils pour ne pas perdre la soirée :

- dessiner d'abord la fixation sur l'axe Z, puisque le porte-feutre de mardi a déjà résolu ce problème ;
- garder des pièces petites et simples : une impression de deux heures ratée à 17 h ne se relance pas ;
- choisir la machine de fabrication selon la pièce (impression 3D pour une forme en volume, découpe laser pour une pièce plate) ;
- prévoir un réglage (un trou oblong, une vis) là où une cote est incertaine.

L'outil doit être en fabrication avant la fin de la journée.

### Prévoir la commande de l'outil

Si l'outil a besoin d'être mis en marche puis arrêté (une pompe, une pompe à vide avec une ventouse, un petit moteur, un électroaimant...), il se commande depuis le G-code par la **sortie actionneur** de la machine.

Cette sortie est préparée à l'avance par l'encadrant sur chaque fraiseuse : un connecteur qui délivre du **12 V** quand le G-code envoie `M3 S1000`, et plus rien après `M5`. L'outil s'y branche directement, sans toucher à la carte de commande.

```mermaid!
flowchart LR
  A[G-code<br>M3 / M5] --> B[Carte de la machine]
  B -- signal --> C[Sortie actionneur<br>12 V, préparée<br>par l'encadrant]
  C --> D[Outil de l'équipe<br>pompe, moteur,<br>électroaimant...]
```

Ce que l'équipe doit vérifier pour son actionneur :

- il fonctionne en **12 V** ;
- il consomme un courant que la sortie peut fournir (le demander à l'encadrant, puis le mesurer au multimètre) ;
- s'il contient un moteur ou une bobine (pompe, moteur, électroaimant), une **diode de roue libre** est soudée à ses bornes, pour protéger la sortie quand il s'arrête.

{% include message.html title="Uniquement sur la sortie actionneur" message="Rien ne se branche directement sur la carte de commande : un mauvais branchement la détruit, et la machine est alors perdue pour la semaine. Brancher et débrancher l'outil machine hors tension, et faire vérifier la diode et le courant par l'encadrant avant le premier essai." status="is-danger" icon="fas fa-bolt" %}

![Multimètre en train de mesurer un circuit monté sur une breadboard](multimetre-breadboard.jpg){: style="max-width: 480px; display: block; margin: 0 auto;"}
*Mesurer le courant de l'actionneur au multimètre avant de le brancher sur la machine.*
{: .has-text-centered .is-size-7 }

Deux remarques sur la commande :

- la broche de la fraiseuse obéit elle aussi à `M3` / `M5` : elle reste débranchée tant que l'outil de la mission est monté ;
- la sortie est soit en marche, soit à l'arrêt. Pour doser (une quantité d'eau, une durée d'aspiration), jouer sur la durée de la pause `G4` plutôt que sur la valeur de `S`.

Une ventouse reliée à une pompe à vide permet de prendre et de déposer des objets. Attention : quand la pompe s'arrête, le vide peut tenir dans le tuyau et l'objet ne tombe pas. Prévoir une petite fuite (un trou fin dans le support de la ventouse) et vérifier au premier essai que l'objet se lâche bien.

Un outil passif (une pointe, un tampon, un poinçon) n'a besoin d'aucune commande : c'est la descente en Z qui fait le travail.

Pour la mission [Mesurer une surface](/workshops/machine-week/missions/#mesurer-une-surface), le micro-interrupteur se branche sur l'**entrée de mesure**, préparée elle aussi par l'encadrant. Il n'a besoin d'aucune alimentation.

### Écrire le programme

Une mission qui agit en vingt points demanderait des centaines de lignes de G-code écrites à la main, avec autant d'occasions de se tromper. Le programme Python les écrit à la place de l'équipe.

Pour chaque point, le G-code répète presque toujours le même motif :

```text
G0 Z5            ; monter au-dessus de la zone de travail
G0 X30 Y40       ; aller au point
G1 Z-2 F200      ; descendre, lentement
M3 S1000         ; mettre l'outil en marche (si besoin)
G4 P1            ; attendre 1 seconde
M5               ; arrêter l'outil
G0 Z5            ; remonter
```

Le programme n'a donc que trois choses à faire : écrire un en-tête, répéter ce motif pour chaque point de la mission, écrire une fin. Les points peuvent être calculés (une grille de 4 × 5, par exemple) ou lus dans un fichier.

Vu de dessus, un programme qui agit sur une grille de points peut les parcourir ligne par ligne, en revenant chaque fois au début, ou en serpentin, en changeant de sens à chaque ligne. Le serpentin évite les longs retours à vide :

<figure class="has-text-centered">
<svg viewBox="0 0 520 210" width="100%" style="max-width: 520px" role="img" aria-label="Deux parcours d'une grille de 3 lignes de 4 points : ligne par ligne avec retour au début, et en serpentin">
  <style>.pt{fill:#ef2e31}.mv{stroke:#3f3f46;stroke-width:2;fill:none}.rt{stroke:#a1a1aa;stroke-width:1.5;stroke-dasharray:5 4;fill:none}.lb{font:14px sans-serif;fill:#3f3f46;text-anchor:middle}</style>
  <g transform="translate(20,20)">
    <path class="mv" d="M20 20 H200"/><path class="rt" d="M200 20 L20 80"/><path class="mv" d="M20 80 H200"/><path class="rt" d="M200 80 L20 140"/><path class="mv" d="M20 140 H200"/>
    <g class="pt"><circle cx="20" cy="20" r="6"/><circle cx="80" cy="20" r="6"/><circle cx="140" cy="20" r="6"/><circle cx="200" cy="20" r="6"/><circle cx="20" cy="80" r="6"/><circle cx="80" cy="80" r="6"/><circle cx="140" cy="80" r="6"/><circle cx="200" cy="80" r="6"/><circle cx="20" cy="140" r="6"/><circle cx="80" cy="140" r="6"/><circle cx="140" cy="140" r="6"/><circle cx="200" cy="140" r="6"/></g>
    <text class="lb" x="110" y="180">Ligne par ligne</text>
  </g>
  <g transform="translate(280,20)">
    <path class="mv" d="M20 20 H200 V80 H20 V140 H200"/>
    <g class="pt"><circle cx="20" cy="20" r="6"/><circle cx="80" cy="20" r="6"/><circle cx="140" cy="20" r="6"/><circle cx="200" cy="20" r="6"/><circle cx="20" cy="80" r="6"/><circle cx="80" cy="80" r="6"/><circle cx="140" cy="80" r="6"/><circle cx="200" cy="80" r="6"/><circle cx="20" cy="140" r="6"/><circle cx="80" cy="140" r="6"/><circle cx="140" cy="140" r="6"/><circle cx="200" cy="140" r="6"/></g>
    <text class="lb" x="110" y="180">En serpentin</text>
  </g>
</svg>
<figcaption class="is-size-7 has-text-grey">Points d'action en rouge, déplacements en gris foncé, retours à vide en pointillés.</figcaption>
</figure>

```mermaid!
flowchart LR
  A[Liste des points<br>calculée ou lue<br>dans un fichier] --> B[Programme Python]
  B --> C[Fichier G-code]
  C --> D[NC Viewer<br>contrôle du trajet]
  D --> E[Essai au feutre]
  E --> F[Mission]
  D -. erreur .-> B
  E -. erreur .-> B
```

L'IA peut aider à écrire ce programme, avec Ottonio par exemple (voir [utiliser l'IA](/workshops/machine-week/syllabus/#utiliser-lia)). Mais chaque ligne doit pouvoir être expliquée par l'équipe, et le G-code produit doit toujours être relu avant d'aller sur la machine. Pour le contrôler sans machine, l'ouvrir dans [NC Viewer](https://ncviewer.com/) : le trajet s'affiche, et une erreur de signe ou un point hors de la zone se voit tout de suite.

### Essayer au feutre

Avant que l'outil soit prêt, le programme peut déjà être essayé avec le porte-feutre de mardi : une feuille sur le plateau, le zéro pièce posé, et la machine dessine un point à chaque endroit où l'outil agira. Ce dessin montre si les positions, l'espacement et l'ordre sont les bons, sans rien risquer.

## Avant de partir

- [ ] Le mini cahier des charges est dans le dépôt, avec le critère de réussite de la démo.
- [ ] L'outil est dessiné et sa fabrication est lancée.
- [ ] L'actionneur, s'il y en a un, est choisi : 12 V, courant mesuré, diode en place.
- [ ] Le programme produit un G-code complet, relu et essayé au feutre.
- [ ] Le planning de jeudi matin est prêt : qui fait quoi dès l'arrivée.
- [ ] Chaque membre a complété son journal de bord.

---

Photo : multimètre sur une breadboard, [Zeroping](https://commons.wikimedia.org/wiki/File:Multimeter_probes_on_breadboard.jpg), CC BY 4.0.
{: .is-size-7 .has-text-grey }
