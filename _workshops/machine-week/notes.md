# Notes de travail : Atelier « Machine Week »

> Fichier de suivi interne, **pas une page du site** (exclu du build via
> `_config.yml`). Sert à reprendre le travail d'une session à l'autre.

Dernière mise à jour : 2026-12-13.

## À lire en premier : décisions du 2026-12-13

Session de travail avec Adrien, la veille du lundi de l'atelier. Ces
décisions priment sur tout ce qui suit dans ce fichier.

### Structure de l'atelier

- **Par jour** : un deck `slides/<jour>.md`, projeté en ouverture de
  journée et consultable par les étudiants, puis une suite de **pages
  d'activité courtes** dans `<jour>/` (objectif, étapes `step-tuto`
  illustrées, critères de validation). Sur `index.md`, une section
  `special_sections` par jour (le deck d'abord, puis les activités dans
  l'ordre) ; les mêmes activités sont enchaînées dans `tutorials:` pour la
  barre de progression. Liens vers des pages partagées avec
  `?project=machine-week`.
- **Toute la semaine est découpée** (2026-12-13) ; les anciennes pages
  `jours/` sont supprimées. Jeudi et vendredi (deux matinées de 3 h) sont
  réunis, à la demande d'Adrien, dans une section, un deck
  `slides/jeudi-vendredi.md` et un dossier `jeudi-vendredi/` :
  25 monter l'outil (45 min), 26 essais progressifs (1 h 30),
  27 préparer la démonstration (45 min, « Avant de partir » du jeudi),
  28 démonstration (1 h 30), 29 finir le dépôt et ranger (1 h 30,
  « Avant de partir » du vendredi). Durées **à valider**.
- Essai à vide du fraisage aligné sur la règle de sécurité du syllabus
  (broche débranchée, fraise immobile), broche rebranchée pour fraiser.
- **Prochaine tâche** : relecture d'ensemble avec Adrien (durées, points
  à confirmer ci-dessous), puis commit.
- Guides pratiques de l'atelier (`how_to_guides:`, Adrien 2026-12-13) :
  profilé 20-20, visserie, inserts, règles de conception et dépannage en
  impression 3D, conflits Git.

### Présentation de l'accueil (2026-12-13, Adrien)

- Plus de bloc « Tutoriels » (`hide_tutorials: true`) : il répétait la
  section du jour. Chaque jour est une `special_section` en
  `numbered: true` : le deck en tête (icône), puis les étapes 1, 2, 3…
  à valider dans l'ordre. « Commencer » mène aux slides du lundi
  (`start_url`). `tutorials:` garde toute la semaine dans l'ordre pour la
  navigation dans les pages (la bannière compte sur la semaine entière :
  à revoir quand mardi sera ajouté, les numéros ne repartiront pas à 1).

### Durées (2026-12-13, Adrien)

- Une seule progression pour toute la semaine (décidé) : la numérotation
  continue d'un jour à l'autre sur l'accueil (lundi 1 à 10, mardi 11 à
  17), comme dans la bannière des pages et dans les decks.
- Durées en minutes dans `durations:` de `index.md` (lecture et
  réalisation ; le temps de lecture seul fait 2 à 10 min par page) :
  positionnements 1 h chacun, équipe 30 min, dépôt 30 min, publier,
  Markdown, VS Code, Git, journal 20 min chacun, audit 2 h. Total lundi
  6 h 40. Le `time:` des pages partagées (Méthodologie, docs) reste
  inchangé.

### Deck du lundi (2026-12-13, Adrien)

- Le deck ouvre sur l'atelier : familles de machines, but de la semaine,
  machine, sujets, programme, objectifs, évaluation, livrables, règles.
  Puis « Lundi : faire le point » et le déroulé de la journée, étapes
  numérotées comme sur l'accueil. Titre du deck : « Machine Week ».

### Mercredi (2026-12-13)

- Même découpage par tâche que mardi : 18 choisir son sujet (30 min),
  19 cahier des charges (1 h), 20 esquisser l'outil et se répartir le
  travail (1 h), toute l'équipe ; puis en parallèle 21 fabriquer l'outil
  (2 h 30), 22 commander l'outil (1 h 30), 23 programme Python (2 h 30) ;
  24 essai au feutre, toute l'équipe (30 min), avec « Avant de partir ».
  Durées proposées par Claude, **à valider**.
- Nouveau : un point de départ Python (`grille.py`, grille en serpentin,
  paramètre `AVEC_OUTIL` pour l'essai au feutre), testé : 20 points,
  124 lignes de G-code. Mesure du courant de pompe aussi tuyau bouché.
- `jours/mercredi.md` supprimé ; photo du multimètre déplacée dans
  `mercredi/commander-outil/` ; liens de `sujets.md` et `syllabus.md`
  mis à jour.
- À confirmer : courant maximal de la sortie actionneur (renvoyé à
  l'encadrant dans la page), alimentation de laboratoire 12 V disponible.

### Mardi (2026-12-13, Adrien)

- Une page par tâche (choix d'Adrien), le rôle proposé en sous-titre, le
  parallélisme signalé dans les pages, le deck et la description de la
  section : 11 mise en service (1 h 30), 12 porte-feutre (1 h 30),
  13 premier G-code (1 h), 14 zéro pièce et tracé au feutre, toute
  l'équipe (45 min), 15 dessiner la pièce (45 min), 16 Kiri:Moto (1 h),
  17 fraisage, toute l'équipe (1 h 30), avec « Avant de partir ». Durées
  proposées par Claude, **à valider**. Le total du hero additionne les
  tâches parallèles (~14 h 40) : il surestime la durée réelle.
- Ajouts par rapport à l'ancienne page : supprimer `M3`/`M5` **et
  `G92 X0 Y0 Z0`** du carré pour le tracé au feutre ; poser le zéro là
  où Kiri:Moto place l'origine ; essai à vide outil relevé de la
  profondeur de la pièce + 5 mm ; feutre monté coulissant conseillé.
- `jours/mardi.md` supprimé, photo du pied à coulisse déplacée dans
  `mardi/mettre-en-service/`.
- À confirmer : mousse et fraises fournies (dimensions du brut, diamètre,
  longueur coupante), valeurs de départ des paramètres de coupe (non
  données dans les pages), noms exacts des menus de Kiri:Moto (pages
  rédigées sans les citer).

### Lundi

- **Matin (3 h), en binôme** : deux exercices de **positionnement**, non
  notés, qui servent à l'encadrant à composer les équipes. Formations
  sécurité supposées acquises (pas de visite ni de formations express).
  - `positionnement-impression-3d` : **équerre à nervure** 30 × 25 × 25,
    épaisseur 3, 4 trous Ø 4,5 dans deux directions, 2 lamages Ø 8. Pièce
    choisie parce qu'elle ne se fait pas en découpe à plat (Adrien a refusé
    une plaquette). Orientation d'impression à justifier, cotes contrôlées
    au pied à coulisse. Plan SVG généré par script (pas de CAO sur le poste).
  - `positionnement-decoupe-laser` : **équerre en T fixée sur un profilé
    20-20** (Adrien, 2026-12-13, remplace la croix à mi-bois) : semelle
    80 × 20, deux trous Ø 5,5 à 60 mm d'entraxe sur l'axe de la rainure,
    mortaise 40 × e ajustée au **kerf** ; plaque 46 × 40 à tenon, trou
    Ø 10, gravure. Vis M5 × 8 et écrous marteau. Méthode dans le guide
    `/docs/how-to-guides/fixer-sur-profile-alu/` (FR et EN), réutilisable
    mercredi pour fixer l'outil.
  - Étapes illustrées avec les photos des tutoriels liés ; les mesures
    renvoient au simulateur de vernier et au concept précision/justesse.
- **Après-midi** : `equipe-et-roles`, puis créer le dépôt, le publier,
  Markdown, installer VS Code, Git et GitHub avec VS Code, journal de bord
  (tutoriels de Méthodologie), puis `auditer-la-machine`.

### Équipe

- **Rôles uniquement techniques** : mécanique et conception, électronique,
  G-code et logiciel, à plusieurs par rôle si besoin. **Pas de chef de
  projet** (les étudiants ne savent pas tenir ce rôle) : le planning et
  l'organisation sont l'affaire de toute l'équipe.
- **Un seul journal de bord par équipe** (pas le temps d'en tenir un par
  personne) : dossier `docs/journal/etudiant-1` renommé `equipe`.

### Rédaction (règles aussi dans `CLAUDE.md` et les skills)

- Public d'élèves ingénieurs : **ton adulte**, rien d'enfantin. Jamais
  « défi », « mission », « démo ». Vocabulaire : les cinq **sujets**
  (`sujets.md`, ex-`missions.md`), le **projet** de l'équipe, la **tâche**
  exécutée par la machine, la **démonstration** du vendredi.
- **Écrire en français, pas traduire de l'anglais** : relire chaque phrase
  pour chasser les calques. Garder les termes du métier (« kerf », et non
  « saignée », inconnu en découpe laser).
- **Rédiger en enseignant** : expliquer le pourquoi, phrases construites,
  jamais de formule lapidaire ni de liste de mots sans verbe (« fonctionne,
  douteux, manquant » a été refusé).
- **Formulation neutre**, jamais « je » ni « présentez-moi » : plusieurs
  intervenants possibles. Écrire « à présenter à l'encadrant ».
- **Listes à cocher** : majuscule au début, point à la fin. L'écart entre
  la case et le texte est réglé dans `assets/css/_typography.scss`.

### Image

- `hero.jpg` : 3018 Pro de Peter Metz (Flickr, CC BY-NC-SA 2.0), crédit
  en bas de `index.md`.

### Hypothèses à confirmer avec Adrien

- L'encadrant compose les équipes à partir des binômes du matin.
- Un tronçon de profilé 20-20, des vis M5 × 8, rondelles et écrous
  marteau M5 (rainure de 6 mm) sont fournis au poste de découpe ; largeur
  de rainure des profilés de la 3018 à mesurer, et longueur de vis à
  valider sur un profilé réel.
- Le matériau de découpe laser est fourni ; durée d'impression de
  l'équerre estimée à 20 à 25 min.

### Poste de travail

- Si `make serve` échoue (« command not found: jekyll ») :
  `bundle config set --local path vendor/bundle` puis `bundle install`.
- Si `bundle install` ne peut pas écrire `Gemfile.lock` (fichier appartenant
  à root, reste d'un `sudo`) : le déplacer, il est ignoré par Git et
  régénéré (2026-12-13).

## Objectif

Workshop d'une semaine, étudiants de 2e année (ouvert à tout étudiant ;
environ 24 étudiants, 5 équipes). Prise en main et audit de 5 fraiseuses
VEVOR 3018 déjà assemblées, fraisage mousse obligatoire, puis détournement
de la machine pour une mission (outil sur l'axe Z piloté par
`M3 S` / `M5`, G-code généré par un script Python écrit avec l'IA).

- 2026-12-08 : **plus d'aspect agricole ni Agritech** (« c'était une
  teinte »). Le FarmBot reste dans le syllabus comme exemple
  de portique détourné, pas comme thème des missions.
- Machine That Draws et Machine Week n'utilisent **pas le même matériel** :
  ne jamais mutualiser leurs pages de référence (d'où `grbl.md` /
  `grbl-1-1.md`).

## Pages

- `index.md` : seulement « Le projet » et « Objectifs ».
- `syllabus.md` : la machine, les équipes, le déroulé, Missions (en
  attente), contraintes, sécurité, livrables, usage de l'IA.
- Accueil (2026-12-08) : section « La semaine », **une page par jour**
  (`jours/<jour>.md`) ; les pages de référence vont dans `ressources:`.
  Lundi à mercredi : journées complètes ; **jeudi et vendredi : matin
  seulement, 3 h**.
- **Sortie actionneur câblée d'avance** (décision 2026-12-08) : sur chaque
  machine, l'encadrant installe le module MOSFET sur le connecteur laser
  et fournit un connecteur 12 V commandé par `M3`/`M5`. Les étudiants n'y
  branchent que leur actionneur 12 V (diode de roue libre, courant
  mesuré). À préparer avant la semaine : 5 modules, connecteurs, courant
  max à annoncer aux étudiants.
- `missions.md` : fait (2026-12-08), cinq fiches.
- **Restructuration (2026-12-13)**, demandée par Adrien : les pages
  `jours/*` mélangeaient tout, inutilisables en séance. Désormais, par jour :
  un deck `slides/<jour>.md` projeté en ouverture, puis des pages d'activité
  courtes dans `<jour>/`, enchaînées dans `tutorials:`, et une section
  `special_sections` par jour sur l'accueil. Lundi fait :
  - matin, en binôme : `positionnement-impression-3d` (équerre à nervure
    30 × 25 × 25, trous dans deux directions, lamages ; plan SVG généré par
    script, trois vues et perspective ; choix d'orientation à justifier) et
    `positionnement-decoupe-laser` (assemblage à mi-bois ajusté au kerf). Non noté, sert à composer les
    équipes. Formations sécurité supposées acquises (décision Adrien) ;
  - après-midi : `equipe-et-roles`, puis `creer-repo-template`,
    `publier-son-site`, `syntaxe-markdown`, `installation-vscode`,
    `git-github-desktop-vscode`, `journal-de-bord` (`?project=machine-week`),
    puis `auditer-la-machine`.
  - Les « formations express » et la visite du lundi ont disparu.
  - Hypothèse à confirmer : l'encadrant compose les équipes à partir des binômes.
  - Reste : mardi à vendredi à découper de la même façon (`jours/lundi.md` supprimé).
  - Vocabulaire (Adrien, 2026-12-13) : plus de « mission » ni de « défi »
    (ton adulte) ; `missions.md` renommé `sujets.md`. Projet, sujet, tâche,
    démonstration. « Kerf » et non « saignée ». Chasser les anglicismes.
  - Rôles (Adrien, 2026-12-13) : uniquement techniques (mécanique et
    conception, électronique, G-code et logiciel), à plusieurs par rôle si
    besoin. Pas de chef de projet : l'organisation est l'affaire de tous.
  - Journal de bord (Adrien, 2026-12-13) : un seul journal par équipe
    (dossier `docs/journal/etudiant-1` renommé `equipe`), pas un par personne.
- `jours/mardi.md` à `jours/vendredi.md` : faits (2026-12-08). Mercredi, jeudi et vendredi
  écrits pendant une réunion de l'utilisateur : à relire avec lui.
- Illustrations : photos Commons (pied à coulisse CC BY-SA 3.0, multimètre CC BY 4.0),
  photo de la carte réutilisée depuis la fiche VEVOR, schémas Mermaid, SVG du serpentin.
- Mardi : tâches réparties par rôle (tableaux « Proposition »), porte-feutre
  modélisé et imprimé par l'équipe.
- `evaluation.md` : grille par compétences C1 à C7, 4 niveaux. Décidé le
  2026-12-09 : pas de pondération, toutes les compétences évaluées par
  équipe (pas de part individuelle pour le moment).
- Démo du vendredi (décidé le 2026-12-09) : publique, précédée d'une
  courte présentation orale du travail par chaque équipe.
- Le « kit de démarrage » a été retiré (2026-12-07) : remplacé par des
  contenus de référence, à écrire un par un.

## Contenus de référence

Faits (2026-12-07) :

- Fiche machine `/docs/references/machines/vevor-3018/`.
- Référence `/docs/references/software/g-code/` (avec l'animation `gcode-flow`).
- Fiche `/docs/references/software/grbl-1-1/` : page à part, **ne pas
  toucher `grbl.md`** (utilisée par Machine That Draws, redirige vers
  grbl-servo). Aucun autre atelier ne doit être modifié.

À faire (à discuter) :

- Logiciel d'envoi : **UGS** (corrigé le 2026-12-08, et non gSender ;
  site https://winder.github.io/ugs_website/). La fiche `ugs.md` est partagée
  avec Machine That Draws : ne pas la modifier. Ancienne note :
  pratique sur Machine That Draws ; UGS retiré des ressources).
- Fiche Kiri:Moto (FAO retenue pour la mousse, 2026-12-08).
- Guide : commander un actionneur depuis le G-code (`M3`/`M5`, sortie
  broche, connecteur `PWM - 12V +`, Arduino pour un servo).
  Matière issue de la discussion du 2026-12-08 :
  - **Un seul signal** : GRBL n'a qu'une sortie PWM. Elle pilote à la fois
    le MOSFET de la carte (bornier broche, 24 V) et la broche `PWM` du
    connecteur laser (signal seul, quelques mA). `M3 S…` / `M5` commandent
    les deux ensemble : **débrancher la broche** quand un actionneur est
    sur le connecteur laser. Un seul actionneur commandé par machine.
    À confirmer : broche branchée, `M3 S1000`, mesurer `PWM` (5 V ou 3,3 V ?).
  - `M8` / `M9` (arrosage) serait une commande indépendante, mais la sortie
    n'est sur aucun connecteur de la carte.
  - Alimentation **24 V** ; l'utilisateur n'a que des **pompes 12 V**.
    - Option A (la plus sûre) : convertisseur abaisseur 24 → 12 V (type
      LM2596) sur le bornier broche. Toujours `M3 S1000` (sinon 24 V haché,
      sortie du convertisseur instable) ; débit réglé par la durée `G4 P…`.
      Régler le potentiomètre à 12 V au multimètre avant de brancher la pompe.
    - **Option B validée le 2026-12-08** par l'utilisateur sur une machine :
      pompe 12 V + module IRF520N sur le connecteur laser, « ça fonctionne
      bien ». Reste à noter : alimentation de VIN (12V+ du connecteur ou
      OUT 12V ?), la broche tourne-t-elle en même temps, chauffe du MOSFET.
    - Même montage avec une **pompe à vide et une ventouse** (idée de
      l'utilisateur, 2026-12-08) : prise et dépose d'objets (`M3` = prendre,
      `M5` = lâcher). Piège : à l'arrêt, le vide peut tenir et l'objet ne
      tombe pas ; prévoir une petite fuite calibrée ou une électrovanne de
      mise à l'air.
    - Option B : module MOSFET **IRF520N** (celui que l'utilisateur possède)
      sur le connecteur laser : `12V +` → VIN, `-` → GND (bornier et
      3 broches), `PWM` → SIG, V+/V- → pompe ; VCC libre (LED seule).
      L'IRF520N n'est pas « logic level » : correct en 5 V pour une pompe
      de quelques centaines de mA, inutilisable en 3,3 V. Alternative même
      brochage : IRLZ44N. Courant dispo sur le 12 V de la carte inconnu (si
      la carte redémarre, alim 12 V externe, masse commune).
    - À éviter : pompe 12 V directe sur la sortie broche avec `S500`
      (crêtes à 24 V).
  - `OUT 12V` (côté droit) : sortie 12 V permanente, utilisable pour VIN
    du module MOSFET à la place du `12V +` du connecteur laser (courant
    max inconnu aussi).
  - **Sortie servo** (`Steering Engine`) : la carte en a une, alors que
    GRBL 1.1 standard ne sait pas piloter un servo (PWM broche ~1 kHz,
    servo = impulsion 1 à 2 ms à 50 Hz).
    **Testé le 2026-12-08 : le servo ne bouge pas.** `$I` donne
    `[VER:1.1h.20190825:]` et `[OPT:VS,15,128]` : GRBL 1.1h **standard**
    (V = broche variable, S = anti-rebond des fins de course, 15 blocs de
    planification, 128 octets de tampon série : valeurs par défaut de GRBL
    sur ATmega328P). Aucun support servo dans ce firmware : le connecteur
    sert sans doute à un autre firmware du fabricant.
    Options : (a) Arduino intermédiaire qui lit le PWM broche et commande
    le servo ; (b) flasher grbl-servo (celui de Machine That Draws) : `M3 S`
    donne alors l'angle, mais la broche n'est plus commandable normalement,
    et c'est à refaire sur 5 machines (sauvegarder le firmware d'origine
    avec avrdude avant, si la puce n'est pas verrouillée). Pas pour les
    étudiants pendant la semaine.
  - Toujours : `$32=0` (sinon sortie coupée en `G0`), diode de roue libre
    (1N4007, cathode côté +) aux bornes du moteur, le module IRF520N n'en a
    pas. Essai : `M3 S1000`, `M5`, toucher le transistor après 1 min.
- Concept : chaîne CAO, FAO, G-code.
- Matière déjà rédigée (mémos, script `grille.py` en serpentin) : dans
  l'historique de la conversation du 2026-12-07, pas dans le dépôt.

## Points à confirmer

### Organisation

- [ ] Dates de la semaine.
- [ ] Constitution des équipes (imposée ou libre ?).
- [ ] Organisation GitHub de la promo.
- [ ] Le template à utiliser : `template-project` (Just the Docs) comme
      en Méthodologie ? Le sujet renvoie à `creer-repo-template`.
- [ ] Formations express du lundi : s'appuient-elles sur les modules de
      `certification-securite`, `fab-additive`, `decoupe-laser` ?
- [ ] Outil d'IA autorisé (assistant du site, autre ?).
- [ ] Durée de la présentation orale du vendredi, et qui est invité
      à la démo publique.
- [x] Photo `hero.jpg` : 3018 Pro de Peter Metz (Flickr, CC BY-NC-SA 2.0), 2026-12-13.

### Machine : constaté sur photos (2026-12-07)

- Carte dans un boîtier bleu, ventilateur 12 V. Connecteurs du bas :
  POWER (bouton), RST, PROBE, RUN, HOLD, X-Limit ×2, Y-Limit ×2,
  Z-Limit ×2, OFFLINE (nappe vers le contrôleur hors ligne).
- **Pas de fins de course câblées**, ni de sonde : connecteurs vides.
  Les ajouter est simple (piste de mission 6), mais de base on considère
  qu'il n'y en a pas.
- Haut de la carte : bornier vert (alimentation et broche), moteurs X,
  Y1, Z/Y2, puis un connecteur 3 broches `PWM - 12V +` (prévu pour un
  laser) : source de signal PWM pour un Arduino.
- Côté droit (d'après le schéma du vendeur fourni le 2026-12-08) :
  `Fan` (ventilateur, câblé), `OUT 12V` (sortie 12 V permanente),
  `Steering Engine` (= servomoteur, traduction littérale du chinois),
  bouton `Reset`. Le schéma indique aussi « Power 24V DC », « Grbl 1.1 »
  et deux LED d'état « Spindle ON » / « Laser ON ».
- **Pas de laser** sur les machines (décision, trop dangereux) : écrit
  dans les consignes de sécurité.
- Titre retenu : « Machine Week », slug `machine-week` (ni « Détourne ta CNC », tutoiement, ni « Détourner une CNC »).

### Machine (reste à vérifier)

- [ ] Sérigraphie des connecteurs du côté droit (photo plus nette).
- [ ] Niveau du signal sur `PWM - 12V +` (5 V ou 3,3 V ?) et fréquence.

- [x] Version de GRBL (`$I`, 2026-12-08, une machine) : 1.1h du 2019-08-25.
      Les tampons 15/128 font penser à un ATmega328P (8 bits) et non à
      une carte 32 bits comme le dit l'annonce : à confirmer en lisant la
      référence de la puce.
- [ ] Réglages relevés (`$$`, une machine, 2026-12-08) : `$100-102 = 800`
      pas/mm, `$110/111 = 1200`, `$112 = 1000` mm/min, `$120/121 = 50`,
      `$122 = 20` mm/s², `$30 = 1000`, `$31 = 0`, `$32 = 0` (bon pour une
      pompe), `$20 = 0`, `$22 = 0`. **`$21 = 1` (limites matérielles
      activées) sans fins de course** : risque d'`ALARM:1` intempestive
      sur une perturbation. Décision (2026-12-08) : **ne pas le corriger
      d'avance**, les étudiants le trouvent et le corrigent eux-mêmes mardi
      (encadré dans `jours/mardi.md`). `$130-132 = 200/200/100` mm ne
      correspondent pas à la course réelle (300 × 180 × 40), sans effet
      tant que `$20 = 0`. Bon support pour l'exercice de mardi (mesurer,
      comparer à 800 pas/mm). Relever aussi les 4 autres machines.
- [ ] Arrêt d'urgence physique présent sur les 5 machines ?
- [x] Alimentation de la machine : **24 V** (confirmé par l'utilisateur,
      2026-12-08). Une pompe ou électrovanne **24 V** se branche à la place
      de la broche, sans composant ajouté (`M3`/`M5`, `$32=0`, diode de
      roue libre à vérifier). Une pompe 12 V demande un module MOSFET sur
      le connecteur laser (`PWM` = signal, `12V +` = alim, courant à vérifier).
- [ ] **Sortie broche** : courant max,
      fréquence PWM. Une pompe ou électrovanne de même tension peut s'y
      brancher directement ; **un servo non** (il attend un signal 50 Hz
      de 1 à 2 ms) : il faut un Arduino qui lit le PWM et commande le
      servo, ou le connecteur laser s'il existe.
- [ ] Valeurs de `$30` (S max) et `$32` (mode laser). Le mode laser coupe
      la sortie pendant les `G0` : à désactiver (`$32=0`) pour une
      pompe pendant un `G4`, à vérifier sur la machine.
- [ ] Course Z réellement utilisable une fois la broche démontée ou
      l'outil monté à côté.
- [x] Logiciel d'envoi : UGS. Reste à vérifier les postes où il est installé.
- [x] FAO pour la mousse : Kiri:Moto. Reste : quelle mousse, quelles fraises.
- [ ] Eau autorisée près des machines ? Bacs étanches disponibles ?

### Matériel des missions

- [ ] À commander avant la semaine selon les missions retenues : pompes
      péristaltiques 12/24 V, mini pompe à vide, électrovanne, capteurs
      d'humidité capacitifs, ESP32-CAM, tuyaux, graines, terreau.

## Missions (nouvelles pistes, 2026-12-08)

Proposées : 1 prendre et ranger (ventouse), 2 doser un liquide (abandonnée
par l'utilisateur), 3 tamponner une image (pixel art), 4 dessiner en
pointillé, 5 morpion contre la machine (ventouse), 6 mesurer une surface
(palpage). **L'utilisateur aime la 6**, avec un simple micro-interrupteur :

- interrupteur normalement ouvert entre `PROBE` et GND (`$6=1` si
  normalement fermé) ; `G38.2 Z-10 F50` descend jusqu'au contact, GRBL
  répond `[PRB:x,y,z:1]`. `G38.3` : même chose sans alarme si pas de
  contact. Alarme 4 si le contact est déjà fermé au départ, alarme 5 si
  pas de contact sur la distance (`G38.2`).
- Précision : course morte du micro-interrupteur (quelques dixièmes),
  mais répétable : étalonner sur une cale de hauteur connue.
- Le résultat n'est pas dans le G-code, il revient sur la liaison série :
  le programme Python doit envoyer les lignes lui-même (pyserial) et lire
  les `[PRB:...]`, ou analyser le journal de la console d'UGS.
- Entrée `PROBE` : à câbler d'avance par l'encadrant (rallonge vers un
  connecteur), comme la sortie actionneur. Un interrupteur passif ne
  présente pas de risque pour la carte.

**Décidé (2026-12-08)** : les cinq missions 1, 3, 4, 5, 6 sont gardées,
choisies par les équipes, sur une page à part `missions.md` (dans la
section « L'atelier »). **Une mission différente par équipe** (décidé le 2026-12-08). Matériel à prévoir : pompes à vide 12 V et ventouses,
tampons et encreurs, feutres, micro-interrupteurs, câblage de `PROBE`.

## Pistes de missions agricoles (abandonnées)

> 2026-12-08 : pistes rédigées avec une teinte agricole, **abandonnée**.
> Le principe technique (grille de points, action `M3 S` / `G4` / `M5`)
> reste valable ; les thèmes sont à revoir.

Toutes reposent sur la même base : une grille ou une liste de points,
`G0` au-dessus de chaque point, descente en Z, action `M3 S` / `G4` / `M5`.
Un script de grille (Python, parcours en serpentin) sert de point de départ commun.

### 1. Plantoir et semis de précision

Percer des trous à profondeur constante dans le terreau, puis déposer une
graine par trou (aiguille + mini pompe à vide : aspiration sur `M3`,
lâcher sur `M5`).

- **Intérêt** : espacement et profondeur de semis (Agritech), lien direct
  avec le FarmBot, prise de graine = vrai problème de conception.
- **Faisabilité en 2 jours** : plantoir passif très facile (bon filet de
  sécurité) ; la prise de graine est le vrai défi, à réserver aux
  grosses graines (radis, haricot, courge).
- **Matériel** : plantoir imprimé 3D, pompe à vide 12 V, aiguilles,
  tuyau silicone, bac de terreau.

### 2. Arrosage plante par plante

Doser l'eau au pied de chaque plante, quantité selon la plante, positions
lues dans un CSV.

- **Intérêt** : besoins hydriques (Agritech), étalonnage du débit en
  ml/s, donc une vraie mesure à documenter.
- **Faisabilité** : bonne, une pompe péristaltique se branche sur la
  sortie broche si la tension correspond. Risque principal : l'eau,
  d'où le bac étanche et la protection de la carte.
- **Matériel** : pompe péristaltique, tuyau, buse imprimée, bac, gobelets
  ou plants en godets.

### 3. Carte d'humidité du sol

Planter un capteur capacitif à chaque point de la grille, relever les
valeurs, produire une carte (heatmap) en Python.

- **Intérêt** : boucle mesure, données, décision ; complète la piste 2
  (arroser seulement les zones sèches).
- **Faisabilité** : moyenne, le capteur est lu par un Arduino ou un ESP32
  qu'il faut synchroniser avec le G-code (lecture du PWM de la sortie
  broche comme déclencheur, ou mesure horodatée).
- **Matériel** : capteur capacitif, Arduino/ESP32, support imprimé 3D.

### 4. Scan de culture

Caméra sur l'axe Z, arrêt au-dessus de chaque plante, photo, puis
mosaïque ou suivi de croissance.

- **Intérêt** : phénotypage, vision (Agritech), traitement d'images en
  Python.
- **Faisabilité** : moyenne, prise de vue déclenchée par le PWM ou par
  un intervalle fixe calé sur les `G4`. Assemblage de mosaïque
  ambitieux en 2 jours : se contenter d'une planche de photos numérotées.
- **Matériel** : ESP32-CAM ou smartphone sur support, éclairage.

### 5. Distributeur de granulés ou d'engrais

Doser une quantité de granulés (engrais, semences de petite taille) par
une vis sans fin ou un disque rotatif.

- **Intérêt** : conception mécanique riche (vis, trémie), dosage mesurable
  à la balance.
- **Faisabilité** : moyenne. Un moteur à courant continu sur la sortie
  broche est simple ; un servo demande l'interface Arduino.
- **Matériel** : motoréducteur ou servo, pièces imprimées 3D, balance.

### 6. Améliorer la machine

Fins de course et prise d'origine, sonde Z, protection contre l'eau et
la poussière, rallonge de course Z.

- **Intérêt** : prépare les missions des années suivantes, beaucoup de
  GRBL (`$22`, `$H`, sonde `G38.2`).
- **Faisabilité** : bonne, les connecteurs X/Y/Z-Limit et PROBE sont
  déjà sur la carte, mais lien agri indirect ; à proposer comme
  mission de repli ou à une équipe plus « machine ».
- **Matériel** : micro-interrupteurs, câbles, pièces imprimées.

### Idée d'ensemble

Répartir les pistes 1 à 4 entre les équipes pour reconstituer, le
vendredi, les fonctions d'un FarmBot : semer, arroser, mesurer, observer.
La démo devient une chaîne commune plutôt que cinq démos isolées.
