# CLAUDE.md — makerspace-doc

Documentation du projet pour Claude Code. Ce fichier décrit l'architecture, les conventions et les règles à respecter pour générer ou modifier du contenu sur ce site.

> **Règle de maintenance** : toute information utile à la collaboration avec Claude découverte au fil du travail (convention implicite, piège récurrent, décision d'architecture, comportement inattendu d'un outil) doit être ajoutée ici immédiatement, dans la section la plus pertinente. Ce fichier est une source de vérité vivante, pas un document figé.

## Ce qu'est ce dépôt

Site **Jekyll 4.4.1**, thème `bulma-clean-theme 1.3.1`, déployé sur <https://doc.makerspace-amiens.fr>.
Contenu en **français**, interface et pages traduites en anglais sous `/en/` (voir « Site bilingue »). Édition possible via le CMS Decap (`/admin`) ou directement en Markdown.

Lancer en local : `make serve` (Jekyll + live reload sur `http://localhost:4000`).

---

## Collections et structure

| Collection | Dossier | Layout |
|---|---|---|
| Docs | `_docs/` | `documentation` |
| Ateliers | `_workshops/` | `project-home` (index) + `documentation` (sous-pages) |
| Ressources | `_ressources/` | `documentation` |

`_docs/` est subdivisé par genre Diátaxis :

| Sous-dossier | Genre | Répond à |
|---|---|---|
| `tutorials/` | Tutoriel | « fais avec moi, pas à pas » |
| `how-to-guides/` | Guide pratique | « comment faire X » |
| `references/` | Référence | machines, hardware, logiciels, plans |
| `concepts/` | Concept | théorie, principes |

Règle de tri : étapes séquentielles → `tutorials/`. Tâche réutilisable → `how-to-guides/`. Specs/BOM/fiche produit → `references/`. Principe explicatif → `concepts/`.

---

## Champ `type` — règles strictes

Le champ `type` du front matter est lu par deux filtres de code. **Ne mettre qu'une seule valeur**, parmi les cinq admises :

| Valeur | Où | Lu par |
|---|---|---|
| `tutorial` | `_docs/tutorials/**` | `/docs/` section Tutoriels |
| `how-to` | `_docs/how-to-guides/**` | `/docs/` section Guides |
| `concept` | `_docs/concepts/**` | `/docs/` section Concepts |
| `equipment` | `_docs/references/machines/**` | `/equipment/` |
| `workshop` | `_workshops/*/index.md` | `/workshops/` listing + navbar dropdown |

Pour tout autre fichier (références software/hardware/plans/others, sous-pages d'ateliers, ressources) : **ne pas mettre de champ `type`** — il n'est lu par aucun filtre et serait du bruit.

---

## Front matter — `_docs/**` (layout: documentation)

```yaml
---
layout: documentation
hide_hero: false
hero_image: hero.png
hero_height: is-small
hero_darken: true
image: hero.png
component_toc: true
doc_header: true
type: tutorial          # ou how-to | concept | equipment — voir règles ci-dessus

title: Titre affiché
subtitle: Sous-titre court
description: Une phrase de résumé (SEO + cartes)
author: Prénom Nom

time: 2                 # durée en heures (entier)
difficulty: 1           # 0 découverte → 5 expert

todo: 100               # avancement en % (100 = fini, relu)

prerequisites:
  - label: Aucun pré-requis nécessaire
    link: ""
softwares:
  - label: Arduino IDE
    link: /docs/references/software/arduino-ide/
hardwares:
  - label: Arduino Uno
    link: /docs/references/hardware/arduino-uno/
---
```

- Le corps commence toujours à `##` (jamais `#` — le `title` fait le H1 via le layout).
- `hero_image` et `image` pointent vers le même fichier dans le sous-dossier du `.md`.
- `external_link:` (optionnel) redirige le clic sur la carte directement vers une URL externe (ex : vidéo YouTube, doc externe).

---

## Front matter — `_workshops/*/index.md` (layout: project-home)

```yaml
---
title: Nom du projet
layout: project-home
permalink: /workshops/<slug>/
type: workshop
kind: project          # project = projet à fabriquer | course = thématique/parcours
image: /workshops/<slug>/hero.jpg
project_slug: <slug>
project_image: /workshops/<slug>/hero.jpg
project_tags:
  - Robotique
description: "Une phrase de présentation pour le hero et les cartes."
subtitle: Accroche courte

prerequisites:
  - /workshops/<autre-slug>/
concepts:
  - /docs/concepts/capteurs/
tutorials:
  - /docs/tutorials/software/onshape/onshape-installation/
  - /workshops/<slug>/tutorials/etape-1/
how_to_guides:
  - /docs/how-to-guides/3d-printing-design-rules/
hardware:
  - /docs/references/hardware/arduino-uno/
software:
  - /docs/references/software/arduino-ide/
ressources:
  - /docs/references/others/design-for-3d-printing/
---
```

Options d'affichage (facultatives) :

- `special_sections[].numbered: true` : la section s'affiche en liste d'étapes numérotées (1, 2, 3…) au lieu de cartes ; un deck (`layout: slides`) y apparaît en tête avec une icône, sans numéro. La numérotation continue d'une section numérotée à la suivante (lundi 1 à 10, mardi 11 à 17), comme la barre de progression des pages. Sert aux ateliers découpés par jour.
- `hide_tutorials: true` : masque le bloc « Tutoriels » de l'accueil quand les étapes sont déjà listées dans les `special_sections`. La liste `tutorials:` reste nécessaire : elle porte la barre de progression et le précédent / suivant dans les pages.
- `start_url:` : cible du bouton « Commencer » (par défaut, le premier élément de `tutorials:`).
- `durations:` : durée de chaque étape **dans cet atelier**, en minutes (`<url>: 20`). Prime sur le `time:` (heures) de la page, qu'on ne modifie pas quand la page est partagée avec d'autres ateliers. Affichée en « 20 min », « 1 h 20 » sur l'accueil, dans le total et dans la bannière de progression (include `duration.html`).

Toutes les listes acceptent des URLs internes d'autres collections (cross-referencing autorisé). Le layout `project-home` cherche les pages dans `site.docs | concat: site.workshops | concat: site.ressources` (une page de `_ressources/` peut donc figurer dans `ressources:`) — l'URL doit correspondre exactement au `url` généré par Jekyll (tester avec trailing slash).

### Page partagée entre plusieurs ateliers

Une même page peut figurer dans les listes de plusieurs ateliers (ex. `creer-repo-template` de Méthodologie, aussi utilisé par `portfolio-ingenieur`). Le lien d'une carte porte `?project=<slug>` : la page affiche alors la navigation de l'atelier d'origine (barre de progression et boutons Précédent / Suivant : `documentation.html` génère un `<nav class="tuto-nav" data-project="...">` par atelier qui liste la page dans `tutorials:`, le script montre celui de `?project=`). Pour adapter le contenu :

- **Onglets par atelier** : `content-tabs.html` avec `tab_project1="methodologie-de-projet"`, `tab_project2="portfolio-ingenieur"`... L'onglet de l'atelier d'origine s'ouvre seul ; sans `?project=`, le premier onglet reste affiché (le mettre pour l'atelier historique). Un onglet peut être placé dans le `content=` d'un `step-tuto` via `{% capture %}`.
- **Bloc masqué pour un atelier** : `<div data-project-hide="portfolio-ingenieur" markdown="1">...</div>` (script dans `documentation.html`, chargé seulement si la page contient `data-project-hide`).
- Dans un `{% capture %}` qui commence par une liste, mettre une ligne vide après la balise (sinon MD032).

`prerequisites:` (optionnel) liste les **autres ateliers à suivre avant celui-ci** (URLs `/workshops/<slug>/`). Ils s'affichent dans une section **Prérequis** en haut de la page (juste avant Concepts). Utile pour chaîner un atelier thématique (`kind: course`) en amont d'un projet, ex. « Conception assistée par ordinateur » avant « Machine That Draws ».

### Champ `kind` — projet vs thématique

Le champ `kind` distingue les deux natures d'ateliers, sur la page `/workshops/` (deux sections **Projets** / **Thématiques**) et dans le dropdown de la navbar (deux groupes) :

| Valeur | Nature | Exemples |
|---|---|---|
| `project` | Projet guidé à concevoir et fabriquer de A à Z | `otto-mks`, `machines-that-draws`, `puzzle-bot` |
| `course` | Parcours thématique pour se former à un domaine/une technique | `fab-additive`, `decoupe-laser`, `microcontroleur` |

Le filtre est porté par l'include `card_collections.html` (paramètre `kind="project"` / `kind="course"`). Tout `index.md` d'atelier **doit** avoir un `kind` — sans lui, l'atelier n'apparaît dans aucune des deux sections.

### Site bilingue FR/EN (jekyll-polyglot)

Le site est construit deux fois par le plugin **jekyll-polyglot** (`Gemfile`, groupe `jekyll_plugins`) : le français à la racine, l'anglais sous `/en/` (`languages`, `default_lang`, `exclude_from_localization` dans `_config.yml`). **Toutes les pages existent dans les deux langues** : une page non traduite est servie en français sous `/en/`, avec un bandeau « not translated yet » (`_includes/lang-notice.html`).

**Traduire une page** : créer un fichier frère `<nom>.en.md` à côté de `<nom>.md`, avec `lang: en` et le même front matter traduit. Il prend l'URL de la page française (préfixée de `/en/`) et la remplace dans le build anglais : listes de cartes, ateliers (`project-home`), recherche et navigation suivent automatiquement. Les images restent celles du dossier `<nom>/` (ne pas les copier).

- Pages racine (`index.md`, `docs.md`...) : mettre aussi `permalink:` identique à la version française dans le `.en.md` (sinon `index.en.md` donnerait `/index/`).
- Une page **uniquement** en anglais (atelier `initiation-makerspace`, `lang: en` sans version française) est servie à la racine avec le bandeau « Cette page n'existe qu'en anglais » ; son interface de layout reste en anglais.
- Pour un atelier traduit : traduire l'`index.md` **et** chaque sous-page (la navigation et la barre de progression sont rendues par la sous-page).
- Le code du site n'écrit jamais de lien vers une langue en dur : le sélecteur (`_includes/lang-switch.html`, dans la navbar) et polyglot s'en chargent. Au build anglais, polyglot préfixe de `/en/` tous les `href="/..."` internes ; un lien qui doit rester vers le français s'écrit `{% static_href %}href="..."{% endstatic_href %}`.
- Les **fichiers statiques ne sont écrits qu'une fois**, à leur URL française : le site pèse près de 900 Mo et la limite de GitHub Pages est 1 Go. `_plugins/polyglot-shared-files.rb` empêche leur copie sous `/en/` et réécrit dans le HTML anglais les chemins relatifs (`src="hero.png"`, `url('hero.png')`, `href="plan.pdf"`) vers l'URL française. Ne pas retirer ce plugin ni le contourner.

**Libellés d'interface** : tout passe par `_data/i18n.yml` (clés `fr` / `en`, toujours les deux), jamais en dur.

- Chrome global (navbar, footer, accueil, recherche, widget d'aide, pages de listing `/docs/`, `/workshops/`, `/ressources/`) : `site.data.i18n[site.lang]`, `site.lang` valant la langue du build (`lang_vars` de polyglot).
- Layouts `project-home`, `documentation`, include `project-tutos.html` : variable `_i18n`, d'après `page.lang | default: site.lang`.
- Menus : `_data/navigation.yml` et `_data/footer_navigation.yml` (français) ; leurs versions anglaises `_data/en/navigation.yml` et `_data/en/footer_navigation.yml` les remplacent sous `/en/` (garder les mêmes entrées, dans le même ordre).
- Pages de listing : le corps est dans `_includes/docs-index.html`, `workshops-index.html`, `ressources-index.html`, partagé par `docs.md` / `docs.en.md`, etc. Les noms de catégories (sous-dossiers) sont dans la clé `categories` de `i18n.yml`.
- `<html lang>` suit la langue du contenu (`page.rendered_lang`, posé par polyglot), pas celle de l'interface.

**Limites connues** : Decap CMS ne connaît pas les `.en.md` (il les liste comme des pages à part, et range leurs images dans un dossier `<nom>.en/`) : éditer les traductions en Markdown. Le script `check-workshop.py` rattache un `.en.md` à l'URL française ; `check-translations.py` (skill `commit`, étape « 1 ter ») vérifie que chaque traduction suit sa page française. Les pages de redirection (`tutorials.html`...) renvoient vers la version française.

---

### Sections de cartes : `specials` et `special_sections`

Deux mécanismes, rendus par `_includes/ph-special-section.html` (cartes titre + description + « Découvrir ») :

- `specials:` + `special_section_label` / `_icon` / `_desc` : **une** section en **bas** de page (historique : otto-mks, certification-securite, medieval-challenge).
- `special_sections:` : **plusieurs** sections en **haut** de page, juste après Présentation et avant Prérequis/Concepts, en cartes courtes comme Concepts (icône de la section, titre, `subtitle` ou à défaut `description`). Chaque entrée : `label`, `icon`, `desc`, `items` (liste d'URLs). `large: true` (optionnel) affiche à la place les grandes cartes à image de `specials:` (`image`, `title`, `description` de la page ; ex. section Règlement de `medieval-challenge`).

```yaml
special_sections:
  - label: L'atelier
    icon: fas fa-compass
    desc: "Le programme de l'atelier et ce sur quoi vous êtes évalués."
    items:
      - /workshops/methodologie-de-projet/syllabus/
      - /workshops/methodologie-de-projet/evaluation/
```

**Désactiver une carte sans la retirer** : `disabled: true` dans le front matter de la page listée (ex. `_workshops/cao/evaluation.md`, évaluation fermée en dehors de la période). Dans `special_sections:`, sa carte reste affichée mais grisée, avec un cadenas, le libellé `unavailable` de `_data/i18n.yml` et aucun lien. La page elle-même affiche seulement un message « Indisponible » (contenu et table des matières masqués, layout `documentation`) et sort de la recherche. Ses fichiers (images) restent servis à leur URL. Retirer le champ pour la rouvrir.

### Slides (reveal.js)

Les decks d'un atelier sont listés dans une section de cartes du haut de page (`special_sections:`, voir ci-dessus), comme dans `methodologie-de-projet`.

Un deck est un `.md` avec `layout: slides` (ex. `_workshops/<slug>/slides/<deck>.md`), sans champ `type` et hors de `tutorials:` :

- Front matter : `title`, `subtitle`, `author`, `description`, `kicker` (sur-titre, défaut : nom du site), `back_link` (bouton retour, en général l'URL de l'atelier). La slide de titre est générée à partir de ces champs.
- Chaque `---` du corps (précédé d'une ligne vide, sinon il devient un titre setext) sépare deux slides : le layout découpe le HTML rendu sur `<hr />`. Ne pas utiliser `---` pour autre chose dans un deck.
- Markdown kramdown complet : includes Liquid, Mermaid (` ```mermaid! `, dessiné à l'affichage de sa slide car reveal.css masque les autres en `display: none`), KaTeX, `{: .fragment}` pour une apparition progressive, `<aside class="notes" markdown="1">` pour les notes orateur (touche `S`), `<div class="columns" markdown="1">` pour deux colonnes.
- Habillage inspiré du masque PowerPoint UniLaSalle (rouge du site `#ef2e31`, police Inter, logos dans `assets/img/slides/`) : couverture rouge générée depuis le front matter (trait en L blanc épais, texte calé sur le trait, logo centré en bas), slides de contenu avec petite flèche ↗ et bandeau rouge bas (numéro + logo, `class="no-band"` pour le retirer), `class="slide-section"` = slide de transition rouge avec trait en L épais à angle arrondi, texte calé en bas sur le trait (il monte si le titre s'allonge), logo UniLaSalle centré en bas et texte noir, slide de fin automatique (logo « Demain commence ici » sur grande flèche en filigrane partant du haut, `end_slide: false` pour la retirer). Les listes numérotées s'affichent en `01`, `02`... rouges (sommaire). Flèches SVG dans `_includes/reveal-arrows.html`. Le masque `.pptx` source n'est pas versionné (il serait publié tel quel).
- Vérification visuelle possible : servir `_site` (`python3 -m http.server`) et `firefox --headless --no-remote --profile ~/dossier-visible/p --screenshot ~/dossier-visible/s.png "http://localhost:PORT/...#/N"` (Firefox snap : profil et sortie dans un dossier **non caché** du home, pas dans `/tmp` ni `~/.cache`). Pour voir une slide avec ses fragments affichés : `#/H/V/F` (ex. `#/13/0/2`), sinon un débordement dû aux fragments passe inaperçu. Un graphique (Chart.js, chargé après l'événement `load`) sort vide sur ces captures : faire la capture d'une page locale qui contient la slide dans une `<iframe>` et une image servie avec 7 s de retard, ce qui repousse le `load`.
- Attributs d'une slide : commentaire `<!-- .slide: data-auto-animate data-background-color="#ef2e31" class="slide-section" -->` n'importe où dans la slide (traité par `_includes/reveal-section.html`). Slide de titre : `title_slide_attrs` / `title_slide_class` dans le front matter. Fond sombre : ajouter `class="has-dark-background"` (reveal ne le détecte que pour `data-background-color`) pour passer le texte en blanc.
- **Pas d'apparition progressive du texte** dans les decks d'Alban (atelier `microcontroleur`) : aucun `{: .fragment}`, il les trouve gênants à la lecture. Pour mettre une phrase en avant, `{: .highlight-red}` seul (rouge affiché d'emblée, règle `.highlight-red:not(.fragment)` de `slides.scss`). Le surlignage de code par étapes (`data-line-numbers`) reste permis. Pas non plus de pastilles d'activité (`activity-meta`) dans ces decks : il les a retirées (le chrono automatique n'y est donc pas disponible).
- Slides verticales : `<!-- .down -->` sépare des sous-slides à l'intérieur d'une slide.
- Slide d'activité : sous le titre, `<p class="activity-meta"><span><i class="fas fa-user"></i>Individuel</span><span><i class="far fa-clock"></i>7 min</span></p>` (pastilles, la première en rouge ; Font Awesome 5).
- Aperçu d'une page du site dans une slide : `<iframe class="page-preview" data-src="/url/#ancre" title="..."></iframe>` (`data-src` : chargement à l'approche de la slide ; l'ancre évite l'en-tête vide des pages `hide_hero`). Pratique en sous-slide (`<!-- .down -->`) après la slide qui en parle.
- Chrono d'activité : automatique. La pastille dont l'icône est `far fa-clock` et le texte « N min » ou « 2 × 4 min » devient un compte à rebours (clic ou touche `T` : lancer / pause ; à 0 elle clignote en rouge, un clic la remet à zéro). Rien à écrire de plus dans le deck.
- Lien vers la doc du site : terminer chaque slide de contenu par `[Titre de la page](/url/){: .doc-link}` (pastille avec icône livre ; plusieurs liens sur la même ligne, séparés par une espace). Relier systématiquement les slides aux concepts/tutoriels déjà écrits. Raccourcis clavier : `<kbd>Ctrl</kbd>`.
- Blocs de code : le layout remplace le HTML coloré par Rouge par le texte brut avant l'init, pour que le plugin highlight de reveal.js les colore (sinon les `<span>` s'affichent en clair) ; ` ```text ` reste sans coloration. Les ligatures de JetBrains Mono sont coupées dans `slides.scss` (sinon `|=` s'affiche ⊨ et `>=` ≥).
- Classes du thème : `slide-section` (slide de transition), `slide-center`, `demo-flow` / `demo-box` (`is-accent`, `is-big`) pour les blocs Auto-Animate (même `data-id` d'une slide à l'autre), `big-number`, `caption`, `columns`, `{: .img-md}` après une image (plafond 320px, prioritaire aussi dans `columns`), `{: .img-sm}` (200px, pour une grille : 4 images en paragraphes séparés dans un `columns`), `<div class="columns is-3" markdown="1">` pour trois colonnes, `![Logo](src){: .logo}` (logo de marque en ligne, 64px, sans cadre), `{: .table-dense}` après un tableau de 4 lignes ou plus. Fragments sur un item de liste : `- {: .fragment .fade-up} texte` (l'IAL en ligne suivante s'applique à toute la liste). Code surligné par étapes : `<pre><code class="language-cpp" data-trim data-line-numbers="1|3-5">` en HTML brut.
- Démo complète de toutes ces possibilités : `_workshops/methodologie-de-projet/slides/demo-reveal.md`.
- Images : `![alt](chemin)` puis éventuellement une légende `{: .caption}` ; pour réutiliser les captures d'un tutoriel, chemin absolu (`/workshops/<slug>/tutorials/<tuto>/x.png`), sinon ranger l'image dans le sous-dossier du même nom que le deck. Hauteur plafonnée à 440px (400px en colonnes), **mais une slide illustrée déborde à ce plafond** : une section n'offre que 560px utiles (720 moins 64px de padding haut et 96px bas), et titre + image 440 + légende + pastilles dépassent. Poser `{: .img-md}` après l'image (plafond 320px) dès qu'il y a autre chose que le titre sur la slide : collé (`![alt](src){: .img-md}`) ou à la ligne suivante, les deux marchent (la classe va sur `<img>` ou sur son `<p>`).
- Hauteur d'une slide : le contenu doit tenir dans **560px**. Coûts à connaître : titre `##` 84px, paragraphe 43,5px par ligne (~72 caractères par ligne), item de liste 43,5px, ligne de tableau 60,75px (44,3px en `table-dense`), ligne de code 26px, légende 33px par ligne (~96 caractères), rangée de pastilles `doc-link` 41px, `iframe.page-preview` 472px. Un tableau de 4 lignes ou plus veut `{: .table-dense}` (le seuil de 7 lignes est trop haut en pratique), et les cellules doivent tenir sur une ligne.
- Images : le layout réécrit `<img src=` en `<img data-src=` pour que reveal.js ne charge chaque image qu'à l'approche de sa slide (les `<img>` écrites en HTML brut restent chargées d'emblée). Garder les photos en JPG, 1600 px de large au plus : un PNG de photo pèse vite plusieurs Mo.
- Thème autonome dans `assets/css/slides.scss` (Bulma n'est pas chargé : hormis `message.html`, les includes stylés par Bulma s'affichent bruts). Export PDF : ajouter `?print-pdf` à l'URL puis imprimer depuis Chrome.

## Widget « Besoin d'aide ? » (assistant IA)

L'assistant s'appelle **Ottonio** (nom à utiliser dans les pages qui en parlent, ex. syllabus de `machine-week`). Otto (frame 1 de l'animation de la home, recadrée dans `assets/img/otto-help.webp`) et une bulle en bas à droite de toutes les pages, lien vers l'assistant IA (nouvel onglet). URL et libellé dans `_config.yml` (`help_bot.url`, `help_bot.label`, prioritaire en français), libellés anglais dans `_data/i18n.yml` (`help_bot_label`, `help_bot_aria`), markup dans `_includes/help-bot.html`, style dans `assets/css/_help-bot.scss`.

- Injecté via `_includes/footer-scripts.html`, qui surcharge l'include vide du thème : il est inclus par tous les layouts sauf `slides.html` (pas de widget sur les decks). Tout script ou widget global au site va dans ce fichier.
- Masquer sur une page : `help_bot: false` dans son front matter. Sur mobile, seule la mascotte s'affiche (pas de bulle).
- `_includes/chatbot.html` (ancien iframe Copilot Studio) n'est inclus nulle part.

---

## Navbar — dropdown Ateliers

Le dropdown est **généré dynamiquement** depuis `site.workshops | where: "layout", "project-home"`, trié alphabétiquement et **scindé en deux groupes** (Projets / Thématiques) selon le champ `kind`. Ne pas modifier la liste dans `_data/navigation.yml` — tout atelier avec `layout: project-home` apparaît automatiquement dans le groupe correspondant à son `kind`.

---

## `/docs/` — système de filtrage par catégorie

- **Tutoriels / Guides / Concepts** : filtrés par `type` via `{% include card_collections.html type="tutorial" %}` etc.
- **Références** : filtrées par `path_prefix="_docs/references/"` + `category_path_offset=2`. La catégorie est déduite du sous-dossier (`software/`, `hardware/`, `machines/`, `plans/`, `others/`). **Aucun `type` n'est nécessaire** pour que les références s'affichent.
- Les boutons de filtre (Logiciels / Électronique / Machines / Plans / Autres) sont générés automatiquement depuis les sous-dossiers existants.

---

## Images

- Dossier : sous-dossier **du même nom** que le `.md` (ex : `_docs/tutorials/electronics/port-serie/` pour `port-serie.md`).
- Nommage : **noms descriptifs** en kebab-case (`schema-connexion-tx-rx.png`, `hero.png`), jamais des timestamps horodatés (`2021-11-08-11-37-38.png`).
- Image de couverture : nommer `hero.png` ou `hero.jpg` et la référencer dans `hero_image` et `image`.
- Photos : réelles (jamais générées par IA) et libres, avec crédit (auteur, source, licence) en fin de page : un trait `---` puis le texte suivi de `{: .is-size-7 .has-text-grey }`. Une image sous licence ND (ex. CC BY-NC-ND) ne se recadre, redimensionne ni recompresse jamais : la renommer seulement.

---

## Atelier `methodologie-de-projet` et repo `template-project`

Les tutoriels de cet atelier décrivent le repo **template-project** des étudiants (`~/Documents/GitHub/template-project`, GitHub `Makerspace-Amiens/template-project`), qui est un site **Just the Docs**, pas ce site. Ce repo est la source de vérité : le relire (`docs/`, `project/`, `.github/workflows/ci.yml`) avant de modifier un tutoriel qui le décrit, et le garder aligné quand il évolue (voir `notes.md` de l'atelier pour le détail).

- Les includes `step-tuto.html`, `message.html`, `youtube.html`, `content-tabs.html`... n'existent **pas** chez les étudiants : ne jamais leur demander de les utiliser. Ils disposent de `model3d.html`, `kicad.html`, `graphique.html`, de Mermaid et de MathJax (`docs/_includes/head_custom.html`), et des marqueurs `{: .a_modifier }` / `{: .a_supprimer }`.
- Le `Gemfile` du template est dans `docs/` : toutes les commandes Jekyll s'y lancent.

### Template figé : des étudiants l'utilisent (depuis le 2026-09-25)

Les étudiants de I2 ont dupliqué le template le 2026-09-25 (commit `f258512`). Leurs repos sont des **copies indépendantes** : une modification du template ne les atteint pas, et leurs repos contiennent des **liens en dur** vers ce site.

- **Ne jamais renommer, déplacer ni supprimer** une page de ce site référencée par le template (vérifier avec `grep -rhoE 'https://doc\.makerspace-amiens\.fr[^) "]*' ~/Documents/GitHub/template-project`). En particulier : `/workshops/methodologie-de-projet/`, les concepts `definir-son-besoin`, `constituer-organiser-equipe`, `rechercher-existant-faisabilite`, `tracer-choix-techniques`, les tutoriels `documenter-carte-electronique`, `documenter-systeme-mecanique`, `documenter-code-firmware`, `documenter-assemblage-montage`, `documenter-tests-resultats`, `gerer-projet-github`, `journal-de-bord`, `poster-video-presentation`, et `/docs/tutorials/software/vscode-platformio/installation-vscode/`. Modifier leur contenu est permis ; changer leurs titres de section avec prudence.
- **Côté template** : seulement des ajouts. Pas de suppression ni de renommage de fichier, de dossier ou de page (`mon-robot`, `etudiant-1`, `carte-principale.md`...), sinon les tutoriels ne correspondraient plus à ce que les étudiants ont sous les yeux.
- Les tutoriels doivent rester justes pour la version `f258512` : si un ajout au template est documenté, le présenter comme optionnel (« si votre repo contient... ») pour les repos créés avant.

---

## Atelier `machine-week` : structure par jour

**Avant de reprendre cet atelier**, lire la section « À lire en premier : décisions du 2026-12-13 » de `_workshops/machine-week/notes.md`.

Depuis le 2026-12-13, chaque jour a **un deck** (`slides/<jour>.md`, projeté en ouverture de journée et consultable par les étudiants) et **une suite de pages d'activité courtes** dans `<jour>/` (objectif, étapes `step-tuto`, critères de validation). Sur `index.md`, une section `special_sections` par jour liste le deck puis les activités dans l'ordre ; les mêmes activités sont enchaînées dans `tutorials:` (barre de progression, Précédent / Suivant). Les pages de Méthodologie (`creer-repo-template`, `publier-son-site`, `journal-de-bord`) y figurent aussi, liées avec `?project=machine-week`. Toute la semaine est découpée (les anciennes `jours/<jour>.md` sont supprimées) : lundi (étapes 1 à 10), mardi (11 à 17), mercredi (18 à 24), puis jeudi et vendredi, deux matinées de 3 h, réunis dans une seule section, un seul deck et un dossier `jeudi-vendredi/` (25 à 29). Une page par tâche ; quand des tâches se mènent en parallèle, le rôle proposé est en sous-titre et le parallélisme est signalé dans la page, le deck et la description de la section. Durées par étape dans `durations:` de `index.md`. Vocabulaire : les cinq propositions sont des **sujets** (`sujets.md`), le travail de l'équipe est son **projet**, ce qu'exécute la machine est la **tâche**, et vendredi a lieu la **démonstration** (jamais « mission » ni « démo »). Les rôles d'équipe sont **uniquement techniques** (mécanique et conception, électronique, G-code et logiciel, à plusieurs par rôle) : pas de chef de projet. Le journal de bord est **commun à l'équipe**, pas individuel.

---

## Atelier `microcontroleur` et firmware de référence

Le **firmware de référence** du Pong (PlatformIO, XIAO ESP32S3, écran ST7789) est dans le dossier `fw/` du repo [Makerspace-Amiens/workshop-microcontroller](https://github.com/Makerspace-Amiens/workshop-microcontroller), avec le reste du projet (PCB...). Il fixe les noms, les constantes et le style du code des tutoriels : le relire avant de modifier les TD, et garder leur code aligné dessus. Le Pong des TD est une version **allégée** (un joueur, sans découpage en modules) ; le reste du firmware (second joueur, ordinateur, modules, angle de rebond) figure en « Pour aller plus loin ».

Structure de l'atelier (depuis le 2026-11-02) : les **trois CM d'abord**, puis les **quatre TD**, puis le projet.

| TD | Durée | Contenu | Page |
|---|---|---|---|
| TD1 | 1 h 30 | Toolchain, Blink, port série | `toolchain-blink`, `vscode-port-serie` |
| TD2 | 3 h | Les 4 modules de la mallette sur breadboard (bouton, joystick, buzzer, écran) | `entrees-boutons-joystick` (titre « Les modules de la mallette ») |
| TD3 | 3 h | Conception de la carte sous KiCad : schéma, validation 1, routage, validation 2 | `conception-carte-kicad` |
| TD4 | 3 h | Soudure et tests de la carte finale fournie, puis Pong à un joueur | `souder-tester-carte`, `collisions-fsm-pong` (titre « Le Pong sur la console ») |

- Les étudiants conçoivent leur carte, mais soudent la **carte finale de l'encadrant** (délais de fabrication). Le design de référence n'est jamais publié.
- La mallette : un module écran (TFT 14 broches), un module buzzer, un module bouton, un module joystick, câbles pour breadboard. Le buzzer (sur D3 en TD2) n'est pas sur la carte.
- Le projet (24 h, en binôme, note commune) démarre sur la carte soudée : Snake + joueur 2 dans un navigateur. `ecran-spi-game-loop` n'est plus dans le parcours (tutoriel général).

- **Ce code n'est pas fourni aux étudiants** (ils le recopieraient) : il sert à guider l'écriture des tutoriels et à fixer le niveau attendu. Ne jamais le lier depuis le site, ni le recopier en entier dans une page ; ne pas le remettre dans ce dépôt.
- Le projet Snake n'a pas de tutoriel pas à pas, volontairement : les étudiants se forment et conçoivent leur propre solution (voir `projet-snake.md`).

- Bibliothèque écran : **Adafruit ST7735 and ST7789** (pas TFT_eSPI), `SPI.begin(D9, -1, D10, -1)` puis `tft.init(240, 320, SPI_MODE3)` (CS relié à GND).
- Écran en **portrait** (`setRotation(2)`), raquettes horizontales. Joueur 1 = joystick (axe X, raquette du bas) ; joueur 2 = SW1 (D5, gauche) / SW2 (D6, droite), raquette du haut. Partie en 7 points.
- Identifiants de code en anglais (`InputState`, `gameUpdate`), commentaires en français.

---

## Includes Liquid disponibles

**Message d'alerte** (`is-info`, `is-warning`, `is-danger`, `is-success`) :

```liquid
{% include message.html title="Attention" message="..." status="is-warning" icon="fas fa-exclamation-triangle" %}
```

**Étape de tutoriel** (les tutoriels DOIVENT utiliser cet include, pas des titres numérotés) :

```liquid
{% include step-tuto.html greyBackground=true title="Étape 1" content="..." image="step1.png" %}
```

`content` accepte du Markdown (passé par `| markdownify`). Jusqu'à 4 images (`image`, `image_2`, `image_3`, `image_4`).

**Rangée d'images** :

```liquid
{% include image-row.html image_1="a.png" image_2="b.png" %}
```

**Vidéo YouTube embarquée** :

```liquid
{% include youtube.html video="VIDEO_ID" %}
```

**Simulateur de mouvement d'un robot mobile** (vue de dessus, curseurs + mouvements prédéfinis, trace et CIR) :

```liquid
{% include simulateur-robot.html type="differentiel" %}
```

`type` : `differentiel`, `tricycle`, `ackermann` (commande des roues) ou `omni`, `mecanum`, `swerve` (commande du mouvement voulu, vitesses des roues calculées et saturées). Script `assets/js/robot-sim.js`, chargé une fois par page ; libellés dans la clé `robot_sim` de `_data/i18n.yml`. Exemple : `_docs/concepts/robot-mobile-a-roues.md`.

**Animation des bus série** (UART, I²C, SPI, CAN : trames bit à bit, boutons lecture / pause et vitesse) :

```liquid
{% include bus-protocols.html protocols="i2c" %}
```

`protocols` : un ou plusieurs bus parmi `uart`, `i2c`, `spi`, `can`, séparés par des virgules (défaut : les 4) ; `summary=true` ajoute un tableau comparatif. Web Component `<bus-protocols>` dans `assets/js/bus-protocols.js`, chargé une fois par page, forcé en thème clair. Libellés en français, écrits dans le script (ils restent en français sur les pages `.en.md`). Utilisé dans le concept `bus-communication` de l'atelier `microcontroleur`.

**Animation du trajet d'un G-code** (logiciel d'envoi → carte GRBL → moteurs ou broche, réponse « ok », outil vu de dessus, hauteur Z, état de la broche ; boutons lecture, ligne suivante, vitesse) :

```liquid
{% include gcode-flow.html %}
```

Programme fixe (un carré de 40 mm fraisé à 1 mm) et libellés en français, écrits dans `assets/js/gcode-flow.js` (Web Component `<gcode-flow>`, chargé une fois par page). Utilisé dans le syllabus de l'atelier `machine-week`.

**Visionneuse 3D** (`model-viewer`) et **KiCanvas** (schémas KiCad) : activés automatiquement via `documentation.html` — utiliser les balises HTML natives `<model-viewer>` et `<kicanvas-schematic>`.

---

## Fonctionnalités techniques activées

| Fonctionnalité | Comment l'utiliser |
|---|---|
| **Mermaid.js** | Blocs ` ```mermaid! ``` ` dans le Markdown — rendu automatique en SVG |
| **KaTeX** | Délimiteurs `$ ... $` (inline) et `$$ ... $$` (bloc) — rendu automatique |
| **Model Viewer** | Tag `<model-viewer>` dans le contenu (include `model-viewer-include.html` chargé dans `documentation.html`) |
| **KiCanvas** | Tag `<kicanvas-schematic>` pour afficher des fichiers KiCad |
| **Chart.js** | `{% include graphique.html csv="mesures.csv" titre="…" y="Tension (V)" %}` (CSV dans le sous-dossier de la page, ou chemin absolu `/…`), ou données en ligne `x_valeurs="0,1,2" y_valeurs="5,4.8,4.5" serie="…"` (jusqu'à 3 courbes : `y_valeurs2`/`serie2`, `y_valeurs3`/`serie3`). Options `type` (line, bar, scatter, radar : `x_valeurs` = les branches), `x`, `y`, `hauteur`. Mêmes paramètres que l'include du template étudiant, plus `y_min` (bas de l'axe Y, ex. `y_min="0"`), propre à ce site. Fonctionne aussi dans les slides (hauteur fixe 360 px, texte agrandi). Chart.js est chargé à la demande, seulement sur les pages qui ont un graphique. Exemples dans `_docs/tutorials/writing-guide.md`. |

Mermaid et KaTeX ne sont chargés que sur les pages avec `layout: documentation`.

---

## Markdown et lint

Config dans `.markdownlint.json`. Règles désactivées (intentionnellement) :

| Règle | Raison |
|---|---|
| MD013 | Longueur de ligne non contrainte (contenu prose) |
| MD033 | HTML inline autorisé (boutons, composants Liquid) |
| MD036 | Emphase-comme-titre : style éditorial volontaire dans certains docs |
| MD045 | Texte alt : tâche d'accessibilité séparée |
| MD060 | Alignement de colonnes de tableau : non enforced |
| MD024 `siblings_only` | Titres dupliqués OK si sous parents différents |

Règles importantes à respecter :

- Un seul titre `#` implicite (le `title` du front matter). Le corps commence à `##`.
- Ligne vide avant et après les listes et les blocs de code.
- Nommer les langages des blocs de code (` ```bash `, ` ```cpp `, etc.).
- **Ne pas encadrer de `< >` les URLs à l'intérieur des paramètres Liquid** (`items=`, `content=`, etc.) : markdownlint le fait par erreur lors d'un auto-fix.
- **Ton adulte** : le public est fait d'élèves ingénieurs. Pas de vocabulaire ni de ton ludique ou enfantin (« défi », « mission », « bravo ! », « à toi de jouer »...) : parler d'exercice, de positionnement, de projet, de sujet, d'objectif, de critères de validation. Demandé par Adrien le 2026-12-13.
- **Écrire en français, pas traduire de l'anglais** : relire chaque phrase pour chasser les calques (« mission réussie une fois », « ce qui marche », « démo », « script » pour un programme, « template » hors des pages GitHub qui l'emploient déjà). Termes techniques admis tels quels quand c'est l'usage du métier (ex. **kerf** en découpe laser, pas « saignée »).
- **Rédiger en enseignant** : expliquer le pourquoi avant le comment, avec des phrases construites et pédagogiques. Pas de formules lapidaires ou caricaturales (« à quatre autour d'une machine, la plupart attendent pendant qu'un seul agit »). Formulation neutre, jamais à la première personne : plusieurs intervenants peuvent encadrer un même atelier. Écrire « à présenter à l'encadrant », « l'encadrant forme les équipes », jamais « présentez-moi » ou « je ».
- **Ne jamais utiliser le tiret cadratin `—`** dans le contenu rédigé (`_docs/`, `_workshops/`, `_ressources/`, pages racine) : ni dans le corps, ni dans le front matter, ni dans les paramètres `message=`/`content=` des includes. Remplacer par la ponctuation adaptée au sens (`:` explication, `,` apposition, `;` deux propositions liées, parenthèses pour une incise, ou deux phrases séparées).
- Pour les titres d'étapes, le format est `## Étape 1 : Câbler l'écran` (deux-points, jamais de tiret).
- **Listes à cocher** (`- [ ] ...`) : chaque élément commence par une majuscule et finit par un point (pas de liste à point-virgule). L'écart entre la case et le texte et la suppression de la puce en double sont assurés par `assets/css/_typography.scss` (`.task-list-item-checkbox`) : kramdown colle la case au texte, ne pas retirer cette règle. Demandé par Adrien le 2026-12-13.
- **Piège YAML** : une valeur de front matter qui contient ` : ` doit être mise entre guillemets (`subtitle: "Niveau 2 : Accompagnée"`), sinon Jekyll lève une `YAML Exception` et la page n'est pas générée.

---

## CSS / Thème

- **Ne jamais modifier** le gem `bulma-clean-theme`.
- Toutes les surcharges dans `assets/css/` (partials `_tokens.scss`, `_navbar.scss`, etc.).
- Les variables Bulma sont redéfinies dans `_tokens.scss` avant `@import "main"`.
- Palette : zinc (shadcn/ui), accent principal `#ef2e31` (rouge UniLaSalle), fond blanc uniquement (`--bg: #ffffff`).

---

## Skills Claude Code

Les workflows récurrents du dépôt sont des **skills** dans `.claude/skills/<nom>/SKILL.md`
(et non des slash commands : un skill se déclenche aussi sur l'intention, sans avoir à
taper la commande). Chacun reste invocable par `/<nom>`.

| Skill | Rôle |
|---|---|
| `commit` | Commit suivant Conventional Commits 1.0.0 et les conventions du dépôt |
| `new-tutorial` | Tutoriel dans `_docs/tutorials/` |
| `new-how-to` | Guide pratique dans `_docs/how-to-guides/` |
| `new-concept` | Concept dans `_docs/concepts/` |
| `new-reference` | Fiche de référence dans `_docs/references/` (gabarits par sous-dossier dans `references/`) |
| `new-ressource` | Ressource dans `_ressources/` |
| `new-workshop` | Atelier complet dans `_workshops/` |
| `new-workshop-page` | Sous-page d'un atelier existant |

Toute règle de contenu ajoutée ici (champ de front matter, convention de nommage,
interdiction typographique) doit être répercutée dans les skills de création concernés,
sinon les nouvelles pages repartiront sur l'ancienne convention.

---

## Commits

Format : `type(scope): description courte` — voir `CONTRIBUTING.md` pour la liste complète.
La convention suit [Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/) ;
la spec et la procédure complète sont dans le skill `.claude/skills/commit/` (invoqué par `/commit`).

**Avant tout commit qui touche un atelier** (ou une page de `_docs/` qu'un atelier référence), vérifier la cohérence de l'atelier : liens et pages (`python3 .claude/skills/commit/scripts/check-workshop.py <slug>`), anciennes valeurs encore présentes ailleurs, notions des slides couvertes par les concepts et tutoriels. Les divergences sont présentées à l'utilisateur avant correction. Procédure complète : étape « 1 bis » du skill `commit`.

**Avant tout commit qui touche une page, `_data/i18n.yml`, un menu, un layout ou un include**, vérifier la concordance des traductions : `python3 .claude/skills/commit/scripts/check-translations.py` (traductions orphelines, front matter divergent, pages françaises modifiées sans leur `.en.md`, clés `i18n.yml` manquantes, menus désalignés, libellés en dur). Procédure : étape « 1 ter » du skill `commit`.

Scopes courants : `docs`, `workshop`, `theme`, `nav`, `config`.
Types courants : `feat` (nouveau contenu), `fix` (correction), `chore` (tooling/config), `style` (CSS).

Exemples :

```text
feat(docs): add serial port and plotter tutorial
fix(nav): generate workshops dropdown dynamically instead of a stale list
chore(docs): fix all markdownlint errors across the project
```
