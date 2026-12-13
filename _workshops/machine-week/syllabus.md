---
layout: documentation
hide_hero: true
component_toc: true
doc_header: true

title: Syllabus de l'atelier
subtitle: Le but de la semaine, son déroulé et ce qui est attendu
description: Pourquoi la Machine Week, comment elle se déroule, de la prise en main de la fraiseuse à la démonstration finale, et ce qu'il faut rendre.
author: Adrien Bracq

todo: 60
---

## En bref

| | |
|---|---|
| **Public** | Étudiants de 2e année, ouvert à tout étudiant |
| **Durée** | Une semaine : journées complètes du lundi au mercredi, matinées de 3 h le jeudi et le vendredi |
| **Équipes** | 5 équipes mixtes de 4 à 5 étudiants, une machine par équipe |
| **Machine** | Fraiseuse CNC de bureau [VEVOR 3018](/docs/references/machines/vevor-3018/) |
| **À la fin** | Une pièce fraisée en mousse, un outil conçu et démontré sur la machine, un dépôt GitHub documenté |

## Pourquoi cet atelier

<div class="columns">
  <figure class="column has-text-centered">
    <img src="imprimante-3d.jpg" alt="Imprimante 3D de bureau" style="height: 220px; width: 100%; object-fit: cover; border-radius: 8px;">
    <figcaption class="is-size-7 has-text-grey">Une imprimante 3D</figcaption>
  </figure>
  <figure class="column has-text-centered">
    <img src="fraiseuse-cnc.jpg" alt="Fraiseuse CNC de bureau en train d'usiner une pièce" style="height: 220px; width: 100%; object-fit: cover; border-radius: 8px;">
    <figcaption class="is-size-7 has-text-grey">Une fraiseuse CNC</figcaption>
  </figure>
  <figure class="column has-text-centered">
    <img src="farmbot.jpg" alt="FarmBot : portique trois axes au-dessus d'un potager" style="height: 220px; width: 100%; object-fit: cover; border-radius: 8px;">
    <figcaption class="is-size-7 has-text-grey">Le FarmBot, un portique détourné en robot potager</figcaption>
  </figure>
</div>

Imprimante 3D, découpeuse laser, fraiseuse, traceur : sous des formes très différentes, toutes ces machines fonctionnent de la même façon. Des moteurs déplacent un outil le long d'axes, et une carte électronique exécute une liste d'instructions qui dit où aller, à quelle vitesse et quoi faire une fois arrivé. Cette liste est écrite dans un langage commun, le **G-code**.

L'animation ci-dessous suit un petit programme qui fraise un carré : chaque ligne part de l'ordinateur, la carte de la machine l'exécute en commandant les moteurs ou la broche, puis répond « ok » pour recevoir la suivante.

{% include gcode-flow.html %}

Comprendre une de ces machines en profondeur, c'est donc comprendre toutes les autres. C'est aussi pouvoir s'en servir pour autre chose que ce pour quoi elle a été vendue : une fraiseuse n'est qu'un portique à trois axes, et la fraise n'est qu'un outil parmi d'autres. Le [FarmBot](https://farm.bot/) en est un bon exemple : ce robot potager open source reprend le même portique, posé au-dessus d'un bac de culture, avec des outils pour semer, arroser et observer les plantes.

La Machine Week part de là. Pendant cinq jours, chaque équipe apprend à maîtriser une fraiseuse CNC, puis la transforme en outil au service d'une autre tâche.

## Le but de la semaine

La semaine se déroule en deux temps.

**Maîtriser la machine (lundi et mardi).** Avant de détourner une machine, il faut savoir comment elle fonctionne, comment la régler et comment lui parler. L'équipe ouvre la fraiseuse, en fait l'inventaire, la met en service, écrit ses premières instructions à la main, puis fraise une vraie pièce. Ce fraisage est le point de passage obligé : il prouve que la machine est maîtrisée.

**Détourner la machine (mercredi à vendredi).** L'équipe remplace la fraise par un outil de sa conception, adapté au sujet choisi, et écrit un programme qui produit automatiquement le G-code de la tâche. Le vendredi, la machine exécute cette tâche en public.

{% include message.html title="Pas un TP à suivre pas à pas" message="Les pages de ce site donnent des repères, mais c'est à l'équipe de chercher, d'essayer, de se tromper et de recommencer. Une erreur n'est pas un problème tant qu'elle est comprise et notée dans la documentation : c'est souvent ce qui sera le plus utile à l'équipe suivante." status="is-info" icon="fas fa-lightbulb" %}

## Programme de la semaine

Chaque jour s'ouvre sur un deck projeté en début de séance, puis se déroule en étapes numérotées, à valider dans l'ordre, sur la [page de l'atelier](/workshops/machine-week/) ; jeudi et vendredi, deux matinées de 3 h, partagent une même section. Le résumé ci-dessous donne la logique d'ensemble.

```mermaid!
flowchart LR
  L[Lundi<br>faire le point] --> M[Mardi<br>maîtriser]
  M --> V{Pièce en<br>mousse fraisée ?}
  V -- oui --> Me[Mercredi<br>concevoir et fabriquer]
  V -. pas encore .-> M
  Me --> J[Jeudi matin<br>faire fonctionner]
  J --> Ve[Vendredi matin<br>démontrer et transmettre]
```

### Lundi : faire le point

Le matin, en binôme, deux exercices de positionnement font le point sur la CAO, l'impression 3D et la découpe laser, utilisées toute la semaine : une équerre à nervure à modéliser, imprimer et contrôler, puis une équerre découpée au laser, ajustée au kerf et fixée sur un profilé aluminium comme ceux du châssis de la fraiseuse.

L'après-midi, les binômes forment les équipes ; chaque équipe se répartit les rôles, crée son dépôt GitHub, puis fait l'**audit de sa machine**, chacun sa partie : de quoi est-elle faite, quelle carte la commande, quel logiciel tourne dessus, dans quel état est-elle, quels sont ses réglages ? Cet audit devient la première page de sa documentation.

Le soir, l'équipe sait ce qu'elle a entre les mains.

Voir [les slides du lundi](/workshops/machine-week/slides/lundi/).

### Mardi : maîtriser

Le matin, l'équipe met la machine en service. Elle lit ses réglages et vérifie qu'ils sont justes : un déplacement demandé de 100 mm donne-t-il bien 100 mm ? Elle apprend ensuite à indiquer à la machine où se trouve la pièce (le **zéro pièce**), puis écrit son premier G-code à la main : un carré, puis ses initiales, tracées avec un porte-feutre qu'elle a dessiné et imprimé elle-même.

L'après-midi, l'équipe **fraise une pièce en mousse**. La pièce est dessinée en 3D (CAO), le logiciel de FAO [Kiri:Moto](https://grid.space/kiri/) calcule le chemin de la fraise et produit le G-code, que la machine exécute.

Le soir, la pièce en mousse est fraisée : c'est l'étape qui valide la maîtrise de la machine.

Voir [les slides du mardi](/workshops/machine-week/slides/mardi/).

{% include message.html title="Le fraisage mousse est obligatoire" message="Aucune équipe ne passe à la suite sans avoir fraisé sa pièce en mousse. C'est la preuve que la machine est maîtrisée : réglages, origine sur la pièce, passage du dessin au G-code." status="is-warning" icon="fas fa-exclamation-triangle" %}

### Mercredi : concevoir et fabriquer

Le matin, l'équipe choisit son sujet et le précise dans un **cahier des charges simplifié** : qu'est-ce que la machine doit faire exactement, avec quelle précision, dans quelles conditions ? Les croquis de l'outil suivent aussitôt.

L'après-midi, l'outil est dessiné et sa fabrication lancée au MakerSpace. En parallèle commence le programme Python qui écrira le G-code à la place de l'équipe : une machine qui doit agir en vingt points ne se programme pas ligne par ligne à la main.

Le soir, le besoin est défini, l'outil est en fabrication et le programme a produit ses premières lignes de G-code.

C'est la journée la plus chargée de la semaine : les deux suivantes ne durent qu'une matinée.

Voir [les slides du mercredi](/workshops/machine-week/slides/mercredi/).

### Jeudi matin : faire fonctionner

Trois heures pour monter l'outil sur la machine, avec son électronique si besoin, mettre au point le programme et enchaîner les essais. Chaque échec indique ce qu'il reste à corriger.

À midi, la tâche doit avoir été exécutée au moins une fois de bout en bout.

Voir [les slides du jeudi et du vendredi](/workshops/machine-week/slides/jeudi-vendredi/).

### Vendredi matin : démontrer et transmettre

Trois heures : chaque équipe présente son travail lors d'une **démonstration publique** (une courte présentation orale, puis la tâche exécutée en conditions réelles), puis termine sa documentation et rend son travail.

## Les sujets

À partir du mercredi, chaque équipe détourne sa machine pour traiter l'un des cinq sujets proposés, qu'elle choisit elle-même ; deux équipes ne peuvent pas prendre le même : prendre et ranger des jetons, tamponner une image, dessiner en pointillé, jouer au morpion, mesurer une surface. Toutes reposent sur le même principe : un outil monté sur l'axe Z, et un programme Python qui génère le G-code.

Voir [les sujets](/workshops/machine-week/sujets/).

## Les équipes et les rôles

Chaque équipe compte 4 à 5 étudiants et dispose de sa propre machine.

Sur une semaine aussi courte, le temps machine est compté : pendant qu'un membre de l'équipe travaille sur la fraiseuse, les autres préparent la suite. Les rôles organisent ce travail en parallèle. Ce sont des rôles techniques : chacun prend en charge un domaine, sans pour autant travailler seul.

| Rôle | Responsabilités |
|---|---|
| Mécanique et conception | Dessin et fabrication de l'outil, montage sur la machine |
| Électronique | Choix et branchement de l'actionneur de l'outil, mesures |
| G-code et logiciel | Réglages de la machine, programme Python, essais |

Trois rôles pour quatre ou cinq étudiants : certains rôles sont donc tenus à plusieurs. Les rôles peuvent changer en cours de semaine. L'organisation de l'équipe (planning, répartition des tâches, points d'avancement) est l'affaire de tous.

**Documenter n'est pas un rôle** : chacun documente ce qu'il fait, au moment où il le fait (photos, mesures, fichiers, explications), dans le dépôt de l'équipe. L'équipe tient un **journal de bord** commun, complété à chaque séance : ce qui a été fait, pourquoi, et ce qu'il reste à faire. Sur une semaine aussi dense, un journal par personne serait trop lourd ; chacun contribue au journal de l'équipe.

## La machine et ses limites

Chaque équipe dispose d'une [VEVOR 3018](/docs/references/machines/vevor-3018/), une petite fraiseuse de bureau. Ses dimensions et ses limites guident toute la conception de l'outil :

- **Une course verticale de 40 mm seulement** : l'outil doit être compact et léger. Mesurer la course réellement disponible avant de dessiner quoi que ce soit.
- **Une surface de travail de 30 × 18 cm** : le support de travail doit y tenir et y être fixé.
- **Pas de capteurs de fin de course** : la machine ne sait pas où elle se trouve à la mise sous tension. L'origine se règle à la main à chaque démarrage, et rien n'arrête un axe qui arrive en butée : vérifier qu'un G-code reste dans la zone de travail avant de le lancer.
- **Une seule sortie pour commander l'outil** : une sortie actionneur en 12 V, préparée par l'encadrant, mise en marche par `M3` et arrêtée par `M5`. L'outil s'y branche, jamais directement sur la carte de commande.

## Sécurité

Une fraiseuse coupe : une fraise qui tourne à plus de 10 000 tours par minute ne fait pas la différence entre de la mousse et un doigt. Quelques règles s'appliquent toute la semaine.

- Utiliser les machines du MakerSpace (imprimantes 3D, découpeuse laser, poste de soudure) **seulement après la formation** correspondante.
- Avant chaque lancement de la fraiseuse : repérer l'**arrêt d'urgence**, vérifier le serrage de la fraise et de la pièce, dégager le plateau.
- Pendant le fraisage : lunettes de protection, cheveux attachés, pas de mains dans la zone de travail, rester à côté de la machine.
- Toujours tester un nouveau G-code **à vide** (outil relevé, broche coupée) avant de l'exécuter pour de vrai.
- Couper l'alimentation avant toute intervention sur le câblage.
- **Aucun module laser** sur les fraiseuses, même si la carte possède un connecteur prévu pour.

## Ce qu'il faut rendre

Le travail d'une semaine n'a de valeur que s'il peut être repris : par l'équipe elle-même dans quelques mois, par une autre promo, ou par n'importe qui tombant sur le dépôt. La documentation n'est donc pas une corvée de fin de semaine, elle s'écrit au fil des jours.

**Le dépôt GitHub de l'équipe**, créé à partir du modèle du MakerSpace (voir [Créer son repo depuis le template](/workshops/methodologie-de-projet/tutorials/creer-repo-template/)), contient :

- l'audit de la machine ;
- la mise en service, étape par étape, et les réglages retenus ;
- les premiers G-code écrits à la main (carré, initiales) et le porte-feutre ;
- le fraisage mousse : fichiers CAO et FAO, G-code, photos ;
- le cahier des charges ;
- la conception de l'outil : CAO et fichiers sources ;
- le programme de génération du G-code, commenté ;
- photos et vidéos des essais et de la démonstration ;
- un bilan et des pistes d'amélioration ;
- le journal de bord de l'équipe (voir [Tenir un journal de bord](/workshops/methodologie-de-projet/tutorials/journal-de-bord/)).

S'y ajoutent **la pièce fraisée en mousse** et **la démonstration publique**, avec sa courte présentation orale, le vendredi matin.

## Utiliser l'IA

L'objectif de la semaine n'est pas d'apprendre la syntaxe de Python, mais de faire travailler une machine. L'IA est donc autorisée pour écrire le programme Python, par exemple avec **Ottonio**, l'assistant IA du MakerSpace (bouton « Besoin d'aide ? » en bas à droite de chaque page de ce site), à trois conditions :

- chaque membre de l'équipe doit pouvoir **expliquer chaque ligne** du programme ;
- le dépôt indique ce qui a été généré avec l'IA et les principales demandes faites ;
- un G-code généré est toujours relu et testé à vide avant d'être exécuté : l'IA se trompe, et c'est la machine qui en subit les conséquences.

---

Photos : imprimante 3D Prusa Mini+, [Klaus-Dieter Keller](https://commons.wikimedia.org/wiki/File:Prusa_Mini%2B.jpg), CC0 ; fraiseuse Roland monoFab SRM-20, [Creative Tools](https://commons.wikimedia.org/wiki/File:3D_Printshow_2014_London_-_Roland_DG_monoFab_SRM-20_Desktop_CNC_milling_machine_(14964338568).jpg), CC BY 2.0 ; [FarmBot Genesis](https://commons.wikimedia.org/wiki/File:FarmBot_Genesis.jpg), FarmBot, CC BY 4.0.
{: .is-size-7 .has-text-grey }
