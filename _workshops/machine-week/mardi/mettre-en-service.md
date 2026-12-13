---
layout: documentation
hide_hero: true
component_toc: true
doc_header: true

title: Mettre la machine en service
subtitle: "Proposé au rôle G-code et logiciel : mesurer les axes, relire les réglages"
description: Mardi matin. Vérifier que chaque axe de la fraiseuse parcourt exactement la distance demandée, corriger les réglages qui doivent l'être et justifier chaque modification dans le dépôt.
author: Adrien Bracq

time: 2
difficulty: 2
todo: 80

prerequisites:
  - label: L'audit de lundi, avec la liste des réglages relevée
    link: /workshops/machine-week/lundi/auditer-la-machine/
softwares:
  - label: UGS (Universal G-code Sender)
    link: /docs/references/software/ugs/
hardwares:
  - label: Fraiseuse VEVOR 3018
    link: /docs/references/machines/vevor-3018/
  - label: Un pied à coulisse ou un réglet
    link: /ressources/tools/general/simulateur-vernier/
---

## Objectif

Une machine à commande numérique ne mesure rien : elle envoie un nombre d'impulsions à ses moteurs et suppose que l'axe a parcouru la bonne distance. Si ce nombre est mal réglé, tout ce qu'elle fabrique est faux, sans qu'aucun message ne le signale. De même, un réglage peut être juste en lui-même et faux pour cette machine-ci : les cartes sont livrées avec des valeurs prévues pour plusieurs modèles.

Cette étape vérifie donc la machine par la mesure, puis relit ses réglages un par un. Elle se mène **en parallèle** des étapes 12 et 13 : pendant ce temps, le reste de l'équipe dessine le porte-feutre et écrit le premier G-code.

{% include message.html title="Garder les anciennes valeurs" message="Avant de modifier un réglage, vérifier que la liste relevée lundi avec `$$` est bien dans le dépôt. En cas d'erreur, c'est la seule façon de revenir en arrière." status="is-warning" icon="fas fa-exclamation-triangle" %}

## Étapes

{% include step-tuto.html
  greyBackground=true
  title="Étape 1 : Vérifier le sens des axes"
  content="Connectez la machine à **UGS** et déplacez chaque axe de quelques millimètres avec les boutons de déplacement manuel.

Sur la VEVOR 3018, c'est le **plateau** qui bouge en Y, pas l'outil : pour un déplacement positif en Y, le plateau vient vers l'avant de la machine, ce qui revient à faire reculer l'outil par rapport à la pièce. Comparez chaque mouvement avec le [repère de la machine](/docs/references/software/g-code/#le-repère-de-la-machine) avant de conclure qu'un axe part à l'envers. Si c'est le cas, le réglage `$3` inverse le sens d'un axe."
  image="/docs/references/software/ugs/image.png" %}

{% include step-tuto.html
  greyBackground=true
  title="Étape 2 : Mesurer un déplacement de 100 mm"
  content="Pour chaque axe (en Z, une course de 30 mm suffit) :

1. placez un repère sur la partie mobile : un trait de feutre ou un morceau de ruban adhésif ;
2. notez sa position, au pied à coulisse ou au réglet ;
3. demandez un déplacement connu, par exemple `G91 G0 X100` (déplacement relatif de 100 mm), puis repassez en absolu avec `G90` ;
4. mesurez la distance réellement parcourue.

Un écart de quelques dixièmes peut venir de la mesure : recommencez deux fois avant de conclure."
  image="/workshops/machine-week/mardi/mettre-en-service/pied-a-coulisse.jpg" %}

{% include step-tuto.html
  greyBackground=true
  title="Étape 3 : Corriger les pas par millimètre"
  content="Si la mesure diffère de la distance demandée, corrigez le nombre de pas par millimètre de l'axe (`$100` pour X, `$101` pour Y, `$102` pour Z) :

nouvelle valeur = valeur actuelle × distance demandée / distance mesurée

Envoyez la nouvelle valeur (par exemple `$100=803.2`), puis **refaites la mesure** : une correction n'est validée que par une nouvelle mesure. La page [GRBL 1.1](/docs/references/software/grbl-1-1/#les-axes) explique d'où vient cette valeur." %}

{% include step-tuto.html
  greyBackground=true
  title="Étape 4 : Relire les réglages un par un"
  content="Reprenez la liste relevée lundi et demandez-vous, pour chaque réglage, s'il correspond à ce que la machine possède vraiment : des fins de course, une prise d'origine, une broche ou un laser, une course de telle longueur.

Les réglages de [fins de course et prise d'origine](/docs/references/software/grbl-1-1/#fins-de-course-et-prise-dorigine) et de [la broche](/docs/references/software/grbl-1-1/#la-broche) méritent une attention particulière. Chaque modification est décidée en équipe et justifiée dans le dépôt." %}

{% include message.html title="Attention aux limites matérielles" message="Le réglage `$21` active les **limites matérielles** : GRBL surveille les entrées des fins de course et arrête tout dès que l'une d'elles semble touchée. Sur une machine qui n'a pas de fins de course, ces entrées ne sont reliées à rien, et une simple perturbation électrique (le moteur de la broche en produit) peut être prise pour un contact. La machine s'arrête alors net au milieu d'un usinage, en `ALARM:1`, et perd sa position. Vérifiez la valeur de `$21`, décidez en équipe de la corriger ou non, et justifiez ce choix." status="is-warning" icon="fas fa-exclamation-triangle" %}

{% include step-tuto.html
  greyBackground=true
  title="Étape 5 : Documenter"
  content="Notez dans le dépôt, pour chaque axe, la mesure, le calcul et la valeur retenue, puis la liste des réglages modifiés avec leur ancienne valeur, la nouvelle et la raison du changement. C'est la preuve que la machine a été vérifiée, et c'est ce dont une autre équipe aura besoin pour remettre une machine en service.

Expliquez ensuite au reste de l'équipe ce qui a été mesuré et modifié : chacun doit pouvoir le refaire." %}

## Critères de validation

À présenter à l'encadrant :

- [ ] Le sens des trois axes est vérifié.
- [ ] Les déplacements des trois axes sont mesurés, et les pas par millimètre corrigés si besoin, mesure de contrôle à l'appui.
- [ ] Chaque réglage modifié, dont `$21`, est justifié dans le dépôt avec son ancienne valeur.

---

Photo du pied à coulisse : [ArtMechanic](https://commons.wikimedia.org/wiki/File:Messschieber.jpg), CC BY-SA 3.0.
{: .is-size-7 .has-text-grey }
