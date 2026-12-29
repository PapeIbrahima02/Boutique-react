# boutique-react

Mini-boutique écrite avec React et TypeScript : catalogue, recherche, filtre par catégorie et panier avec total en francs CFA.

## Installation et lancement

```bash
npm install
npm run dev
```

## Comparaison des deux ateliers

### Les appels de réaffichage

Dans l'atelier 1, j'ai écrit `afficherPanier()` 4 fois et `afficherCatalogue()` 3 fois.
Dans l'atelier 2, je ne les écris jamais : React réaffiche automatiquement quand l'état change.

### Les fichiers identiques

`types.ts`, `catalogue.ts`, `outils.ts` et `panier.ts` sont identiques.
Ils contiennent uniquement des données, des types et des calculs, sans `document` : ils ne dépendent donc pas de la façon d'afficher la page.

### Mon ressenti

- Un avantage de React : le découpage en composants des éléments de la boutique.
- Une difficulté : un peu du mal avec les états (useState).