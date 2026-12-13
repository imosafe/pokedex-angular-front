# Pokédex Angular

Application Pokédex réalisée avec Angular 19. Elle affiche les 151 premiers Pokémon, leurs informations détaillées et permet de constituer une équipe de six Pokémon.

Les données sont récupérées depuis l'API publique [PokéAPI](https://pokeapi.co/) et les images depuis ses ressources officielles.

## Fonctionnalités

- Liste des 151 premiers Pokémon avec numéro, nom et sprite.
- Page de détail pour chaque Pokémon :
  - illustration officielle ;
  - types, taille et poids ;
  - statistiques de combat ;
  - description en français lorsque PokéAPI la fournit ;
  - gestion des erreurs pour les Pokémon introuvables.
- Équipe limitée à six Pokémon.
- Ajout et suppression depuis les pages de détail ou d'équipe.
- Compteur de membres affiché dans la navigation.
- État de chargement, erreur réseau et page 404.

La composition de l'équipe est conservée en mémoire pendant la session de navigation. Elle est réinitialisée lors d'un rechargement de la page.

## Technologies

- Angular 19
- TypeScript 5.7
- RxJS 7
- API Angular `resource` et signaux
- PokéAPI
- Karma / Jasmine pour les tests unitaires

## Prérequis

- Node.js compatible avec Angular 19
- npm

## Installation

Depuis la racine du projet :

```bash
npm install
```

## Démarrage

Lancez le serveur de développement :

```bash
npm start
```

Ouvrez ensuite `http://localhost:4200/`. Les modifications des fichiers sont rechargées automatiquement.

## Routes

| Route | Contenu |
| --- | --- |
| `/` | Liste des Pokémon |
| `/pokemon/:name` | Détails d'un Pokémon |
| `/equipe` | Équipe sélectionnée |
| Toute autre route | Page introuvable |

## Scripts disponibles

```bash
npm start       # Lance le serveur de développement
npm run build   # Produit le build de production
npm run watch   # Compile en mode développement à chaque modification
npm test        # Lance les tests unitaires Karma
npm run format  # Formate les fichiers du dossier src avec Prettier
```

Le build de production est généré dans `dist/pokedex-api-front/`.

## Structure du projet

```text
src/
├── app/
│   ├── api.ts                 # Appels PokéAPI et transformation des réponses
│   ├── app.routes.ts          # Déclaration des routes
│   ├── home.page.ts           # Liste des Pokémon
│   ├── pokemon-detail.page.ts # Page de détail
│   ├── team.page.ts           # Vue de l'équipe
│   ├── team.service.ts        # Gestion de l'équipe avec les signaux Angular
│   └── not-found.page.ts      # Page 404
└── environments/
    ├── environment.ts         # Configuration de production
    └── environment.development.ts
```
