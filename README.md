# 🛒 Shopping Cart - DOM Project

## Description
Un panier d'achat entièrement fonctionnel créé avec du JavaScript Vanilla en utilisant la manipulation du DOM.

## Fonctionnalités

✅ **Ajuster la quantité**
- Boutons "+" et "-" pour augmenter/diminuer la quantité
- Input direct permettant de modifier la quantité manuellement
- Validation pour éviter les quantités négatives

✅ **Supprimer des articles**
- Bouton "Supprimer" pour chaque article
- Suppression instantanée du panier
- Mise à jour automatique du total

✅ **Ajouter aux favoris**
- Cœur cliquable qui change de couleur (🤍 → ❤️)
- Système de favoris intégré
- Indicateur visuel clear

✅ **Calcul du total**
- Calcul automatique du sous-total
- Calcul de la TVA (20%)
- Total global mis à jour en temps réel
- Prix réactif à chaque modification

## Structure du Projet

```
├── index.html       # Structure HTML du panier
├── styles.css       # Styles CSS (responsive)
└── script.js        # Logique JavaScript (DOM manipulation)
```

## Événements DOM Implémentés

### Quantité
- `click` sur les boutons +/-
- `change` sur l'input de quantité

### Suppression
- `click` sur le bouton Supprimer

### Favoris
- `click` sur le bouton cœur

### Calculs
- Mise à jour des totaux après chaque modification
- Récalcul automatique du total général

## Données Exemple

Le panier contient 5 articles de démonstration:
1. Laptop - 799.99 €
2. Souris Wireless - 29.99 €
3. Clavier Mécanique - 149.99 €
4. Écran 27" - 299.99 €
5. Casque Audio - 199.99 €

## Comment Utiliser

1. Ouvrir `index.html` dans un navigateur
2. Modifier les quantités avec les boutons +/- ou l'input
3. Cliquer sur le cœur pour ajouter aux favoris
4. Cliquer sur "Supprimer" pour enlever un article
5. Observer la mise à jour automatique du total

## Fonctionnalités Supplémentaires

- Design responsive (mobile-friendly)
- Animations et transitions fluides
- Message d'erreur si panier vide
- Confirmation lors de la validation
- Logs console pour débogage

## Technologies Utilisées

- HTML5
- CSS3 (Flexbox, Grid, Gradients)
- JavaScript Vanilla (ES6+)
- DOM API

## Améliorations Possibles

- Persistance des données (localStorage)
- Codes de réduction/coupon
- Quantités limitées par article
- Historique des modifications
- Intégration avec une API backend
