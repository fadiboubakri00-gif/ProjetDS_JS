# PetManager - Gestionnaire d'Animalerie

Ce projet est une application web côté client conçue pour gérer l'inventaire d'une animalerie. Il a été développé pour mettre en pratique les concepts fondamentaux du développement web front-end sans l'utilisation de frameworks.

## 🎯 Compétences mises en œuvre

*   **Manipulation du DOM** : Création dynamique de cartes d'animaux, affichage/masquage de modales, mise à jour des compteurs.
*   **Gestion des événements** : Écouteurs sur les formulaires, les boutons d'édition/suppression (délégation d'événements) et la barre de recherche.
*   **API & AJAX (fetch)** : Récupération asynchrone de données (`async/await`) depuis l'API publique `Dog CEO` pour initialiser le catalogue.
*   **Web Storage (localStorage)** : Persistance de l'inventaire dans le navigateur pour conserver les données après rechargement.
*   **Structures de données et Modèles** : Utilisation de classes (ex: `Animal`) pour modéliser les entités.
*   **Modulaé du code** : Découpage logique en plusieurs fichiers JavaScript (`api.js`, `storage.js`, `ui.js`, `models.js`, `app.js`).

## 📁 Structure du Projet

```text
projet_ds/
│
├── index.html          # Point d'entrée, structure sémantique, formulaires et modales
├── css/
│   └── style.css       # Styles (Glassmorphism, variables CSS, layout Grid/Flexbox)
├── js/
│   ├── models.js       # Classe Animal
│   ├── api.js          # Requêtes fetch vers l'API externe
│   ├── storage.js      # Gestion du localStorage
│   ├── ui.js           # Manipulation du DOM et rendus (cartes, alertes)
│   └── app.js          # Logique métier et orchestration des événements
└── README.md           # Documentation
```


## ⚙️ Fonctionnalités principales

*   **Lister les animaux** : Affichage sous forme de grille responsive.
*   **Recherche** : Filtrer la liste en temps réel par nom ou par race.
*   **Ajouter** : Formulaire permettant d'insérer un nouvel animal avec validation des champs.
*   **Modifier** : Remplissage de la modale avec les données de l'animal pour mise à jour.
*   **Supprimer** : Retrait d'un animal avec demande de confirmation.
*   **Notifications (Toasts)** : Retour visuel lors de chaque action (succès, erreur, info).


