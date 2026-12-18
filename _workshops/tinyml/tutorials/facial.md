---
# RÉDACTION : un tutoriel fait réaliser quelque chose, pas à pas, du début à la fin.
# Chaque étape utilise l'include step-tuto.html (jamais de titres numérotés à la main).
layout: documentation
hide_hero: false
image: "Démonstration de reconnaissance faciale joyeuse.png"   
component_toc: true
doc_header: true

title: Reconnaissance des expressions faciales sur ESP32-S3 avec TinyML
description: ""Développer un modèle CNN pour la reconnaissance de sept expressions faciales à partir du jeu de données FER2013, l'optimiser par quantification INT8, le déployer sur un ESP32-S3 équipé d'une caméra et réaliser des prédictions en temps réel à travers une interface web embarquée"
author: Lina Abousalama     
---

## Objectif

Ce tutoriel présente les étapes nécessaires pour développer et déployer un modèle de reconnaissance des expressions faciales sur un ESP32-S3 avec TinyML.

Le système permet de classifier une image selon sept expressions faciales.

- Colère
- Dégoût
- Peur
- Joie
- Neutralité
- Tristesse
- Surprise


## Réalisation du projet


{% include step-tuto.html
greyBackground=true
title="Chargement du jeu de données"
content="Utiliser le jeu de données FER2013, composé de 35 887 images de visages en niveaux de gris de dimension 48 × 48 pixels. Répartir les images en trois ensembles : entraînement, validation et test."
%}

{% include step-tuto.html
greyBackground=true
title="Préparation des données"
content="Pour préparer les images, effectuer les opérations suivantes :

- Normaliser les valeurs des pixels entre −1 et 1.
- Appliquer des techniques d'augmentation des données sur les images d'entraînement.
- Calculer les poids des classes afin de limiter l'impact de leur déséquilibre."
%}

{% include step-tuto.html
greyBackground=true
title="Développement et entraînement du modèle CNN"
content="Construire un réseau de neurones convolutif à l'aide de TensorFlow et Keras pour classifier les sept expressions faciales."
%}

L'architecture du modèle repose principalement sur :

- Trois blocs convolutifs comprenant respectivement 64, 128 et 256 filtres ;
- Des couches Batch Normalization et des fonctions d'activation ReLU ;
- Des couches Max Pooling et Dropout ;
- Une couche Global Average Pooling permettant de limiter le nombre de paramètres ;
- Une couche de sortie Softmax pour la classification des sept expressions faciales.

Entraîner le modèle pendant 100 époques, puis évaluer ses performances sur le jeu de données de test et générer la matrice de confusion afin d'analyser les prédictions correctes et les erreurs de classification.

{% include step-tuto.html
greyBackground=true
title="Optimisation du modèle par quantification INT8"
content="Convertir le modèle en un modèle TensorFlow Lite INT8 en appliquant une quantification post-entraînement (Post-Training Quantization), afin de réduire sa taille et de l'adapter aux contraintes matérielles de l'ESP32-S3."
%}

{% include step-tuto.html
greyBackground=true
title="Déploiement du modèle sur ESP32-S3"
content="Réutiliser le programme de déploiement développé précédemment pour le projet de classification des images de chats et de chiens, puis l'adapter au nouveau modèle de reconnaissance des expressions faciales. Utiliser Arduino IDE et TensorFlow Lite Micro pour réaliser les inférences directement sur l'ESP32-S3."
%}

Les principales adaptations à effectuer sont :

- Remplacer l'ancien modèle par le modèle quantifié en INT8 ;
- Modifier les dimensions de l'image d'entrée de 96 × 96 × 3 à 48 × 48 × 1 ;
- Convertir les images capturées par la caméra en niveaux de gris ;
- Remplacer le redimensionnement par pixel le plus proche par un redimensionnement basé sur la moyenne des pixels ;
- Adapter le prétraitement et la quantification des pixels aux caractéristiques du nouveau modèle, en tenant compte de la normalisation intégrée au CNN ;
- Adapter les opérateurs TensorFlow Lite Micro à la nouvelle architecture ;
- Remplacer les deux classes de sortie par les sept expressions faciales ;
- Remplacer la classification basée sur un seuil par la sélection de la classe ayant le score maximal (Argmax) ;
- Ajouter un mécanisme de verrouillage pour éviter les prédictions simultanées ;
- Adapter l'interface web pour afficher l'expression faciale prédite.

La configuration de la caméra, la connexion Wi-Fi et le principe de fonctionnement du streaming vidéo sont conservés.

{% include step-tuto.html
greyBackground=true
title="Test et validation du système embarqué"
content="Téléverser le programme sur l'ESP32-S3, accéder à l'interface web embarquée depuis un navigateur, visualiser le flux vidéo de la caméra et déclencher une prédiction."
%}

Tester le système avec différentes expressions faciales et observer l'expression faciale prédite ;


{% include step-tuto.html
greyBackground=true
title="Évaluation et comparaison des modèles"
content="Évaluer le modèle initial et le modèle quantifié INT8 sur le même jeu de données de test. Comparer leurs performances en termes d'accuracy et de taille du modèle afin de mesurer l'impact de la quantification. Générer et analyser les matrices de confusion des modèles pour identifier les expressions faciales correctement classifiées et celles qui sont fréquemment confondues."
%}



## Conclusion

Ce projet illustre l'application du TinyML à la reconnaissance des expressions faciales sur des dispositifs embarqués. La quantification INT8 permet de réduire la taille du modèle tout en limitant la dégradation de ses performances.

Cette approche présente un intérêt pour le développement de systèmes intelligents autonomes, notamment en matière de traitement local des données, de confidentialité et de réduction de la dépendance aux infrastructures cloud.
