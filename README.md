# Projet Calculatrice Web - Workflow Git Flow

Ce projet consiste en une calculatrice web minimaliste permettant de réaliser des opérations arithmétiques de base. Le développement a été réalisé en suivant un workflow Git Flow strict, incluant la gestion de branches de fonctionnalités et la résolution de conflits de fusion.

## Fonctionnalités Développées

### Opérations Arithmétiques
- **Addition** : Calcul de la somme de deux nombres réels.
- **Soustraction** : Calcul de la différence entre deux nombres réels.
- **Multiplication** : Calcul du produit de deux nombres réels.

### Interface Utilisateur (UI)
- **Saisie de données** : Deux champs numériques (`input type="number"`) pour les opérandes.
- **Sélection de l'opération** : Menu déroulant (`select`) pour choisir l'opérateur.
- **Déclenchement** : Bouton de calcul pour exécuter l'opération.
- **Affichage** : Zone dédiée pour la présentation du résultat.

## Aspects Techniques et Sécurité

### Gestion du Code
- **Séparation des préoccupations** : Structure organisée en HTML, CSS et JavaScript (DOM).
- **Workflow Git** : Utilisation des branches `main`, `develop` et `feature/*` pour l'isolation des développements.
- **Gestion des conflits** : Résolution manuelle des conflits sur les fichiers `README.md` et `calculator.js` lors des fusions vers `develop`.

### Sécurité (Priorité Absolue)
- **Validation des entrées** : Utilisation de `parseFloat()` et de vérifications `isNaN()` pour s'assurer de la validité des opérandes avant tout traitement.
- **Prévention XSS** : Utilisation exclusive de la propriété `textContent` pour l'affichage des résultats, empêchant l'injection de scripts malveillants.
- **Gestion des erreurs** : Traitement des cas de saisies invalides avec retour d'information explicite pour l'utilisateur.

## Installation

1. Cloner le dépôt :
   ```bash
   git clone [https://github.com/aguillonOTS/projet_web_calculator_AdrienG_ESGI2.git](https://github.com/aguillonOTS/projet_web_calculator_AdrienG_ESGI2.git)
