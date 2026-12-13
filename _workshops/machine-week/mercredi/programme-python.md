---
layout: documentation
hide_hero: true
component_toc: true
doc_header: true

title: Écrire le programme Python
subtitle: "Proposé au rôle G-code et logiciel : un programme qui écrit le G-code de la tâche"
description: Mercredi après-midi. Écrire, avec l'aide de l'IA, un programme Python qui produit le G-code de la tâche (en-tête, séquence répétée pour chaque point, fin), puis le vérifier dans un visualiseur.
author: Adrien Bracq

time: 3
difficulty: 3
todo: 70

prerequisites:
  - label: Le G-code écrit à la main mardi (étape 13)
    link: /workshops/machine-week/mardi/premier-g-code/
  - label: Le cahier des charges (étape 19)
    link: /workshops/machine-week/mercredi/cahier-des-charges/
softwares:
  - label: Python et VS Code
    link: /docs/tutorials/software/vscode-platformio/installation-vscode/
  - label: NC Viewer, visualiseur de G-code
    link: https://ncviewer.com/
hardwares:
  - label: Aucune machine pour cette étape
    link: ""
---

## Objectif

Une tâche qui agit en vingt points demanderait des centaines de lignes de G-code écrites à la main, avec autant d'occasions de se tromper. Le programme Python les écrit à la place de l'équipe, et il suffit de changer un paramètre pour changer la tâche.

Cette étape se mène **en parallèle** des étapes 21 et 22 ; elle reçoit de l'électronique les commandes et les durées de l'actionneur.

## Le principe

Pour chaque point, le G-code répète presque toujours la même séquence :

```text
G0 Z5            ; monter au-dessus de la zone de travail
G0 X30 Y40       ; aller au point
G1 Z-2 F200      ; descendre, lentement
M3 S1000         ; mettre l'outil en marche (si besoin)
G4 P1            ; attendre 1 seconde
M5               ; arrêter l'outil
G0 Z5            ; remonter
```

Le programme n'a donc que trois choses à faire : écrire un **en-tête**, répéter cette **séquence pour chaque point**, écrire une **fin**. Les points peuvent être calculés (une grille de 4 × 5, par exemple) ou lus dans un fichier.

Vu de dessus, les points d'une grille peuvent se parcourir ligne par ligne, en revenant chaque fois au début, ou en serpentin, en changeant de sens à chaque ligne. Le serpentin évite les longs retours à vide :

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

## Un point de départ

Ce programme produit le G-code d'une action répétée sur une grille de points parcourue en serpentin. Il ne traite aucun sujet en particulier : c'est une base à comprendre, puis à adapter.

```python
# grille.py : produit le G-code d'une action répétée sur une grille de points
LIGNES, COLONNES = 4, 5      # nombre de points
PAS = 20                     # écart entre deux points voisins, en mm
X0, Y0 = 20, 20              # position du premier point, en mm
Z_HAUT, Z_BAS = 5, -2        # outil relevé, outil en position de travail
PAUSE = 1                    # durée de l'action, en secondes
AVEC_OUTIL = True            # False pour un essai au feutre : pas de M3 ni de M5


def points():
    """Les points de la grille, en serpentin : une ligne sur deux à l'envers."""
    for i in range(LIGNES):
        colonnes = range(COLONNES) if i % 2 == 0 else reversed(range(COLONNES))
        for j in colonnes:
            yield X0 + j * PAS, Y0 + i * PAS


with open("tache.nc", "w") as f:
    f.write("G21 G90\n")                  # en-tête : millimètres, coordonnées absolues
    f.write(f"G0 Z{Z_HAUT}\n")
    for x, y in points():                 # la même séquence pour chaque point
        f.write(f"G0 X{x} Y{y}\n")
        f.write(f"G1 Z{Z_BAS} F200\n")
        if AVEC_OUTIL:
            f.write("M3 S1000\n")
        f.write(f"G4 P{PAUSE}\n")
        if AVEC_OUTIL:
            f.write("M5\n")
        f.write(f"G0 Z{Z_HAUT}\n")
    f.write("G0 X0 Y0\n")                 # fin : retour à l'origine
    f.write("M30\n")
```

## Étapes

{% include step-tuto.html
  greyBackground=true
  title="Étape 1 : Comprendre le point de départ"
  content="Lancez le programme, ouvrez le fichier `tache.nc` produit et retrouvez-y l'en-tête, la séquence répétée et la fin. Changez un paramètre (le nombre de lignes, le pas), relancez, et observez ce qui change dans le G-code." %}

{% include step-tuto.html
  greyBackground=true
  title="Étape 2 : L'adapter au sujet"
  content="Remplacez la grille par les points de votre sujet : calculés (les cases d'un morpion), lus dans un fichier (une liste de positions), ou tirés d'une image (un pixel sombre devient un point). Reprenez les valeurs du cahier des charges : positions, profondeur, durées, ordre.

L'IA peut aider à écrire ce programme, avec **Ottonio** par exemple (voir [utiliser l'IA](/workshops/machine-week/syllabus/#utiliser-lia)). Elle est un assistant, pas un auteur : chaque membre de l'équipe doit pouvoir **expliquer chaque ligne**, et le dépôt indique ce qui a été généré et les principales demandes faites." %}

{% include step-tuto.html
  greyBackground=true
  title="Étape 3 : Vérifier dans un visualiseur"
  content="Ouvrez le G-code produit dans [NC Viewer](https://ncviewer.com/) : le trajet s'affiche, et une erreur de signe, un point hors de la zone ou un ordre absurde se voit tout de suite. Vérifiez aussi les coordonnées extrêmes : elles doivent tenir dans la surface de 30 × 18 cm et dans la course en Z.

Une erreur se corrige **dans le programme**, jamais à la main dans le G-code : sinon, la correction disparaît à la prochaine génération." %}

## Critères de validation

À présenter à l'encadrant :

- [ ] Le programme produit un G-code complet : en-tête, séquence pour chaque point, fin.
- [ ] Le G-code a été vérifié dans NC Viewer.
- [ ] Chaque membre de l'équipe sait expliquer chaque ligne du programme.
- [ ] Le programme est dans le dépôt, commenté, avec l'usage de l'IA indiqué.
