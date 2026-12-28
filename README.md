# EventHub

Mini-projet Angular 21 (étude de cas individuelle).

## Description

EventHub est une application d'une association étudiante. Elle permet de consulter des événements
(ateliers, conférences, rencontres, compétitions), d'afficher leurs détails, de filtrer la liste par
catégorie et de gérer une sélection de favoris. Tout se passe côté client : les données sont écrites
en TypeScript.

## Versions utilisées

| Outil | Version |
| --- | --- |
| Angular | 21.2 |
| Angular CLI | 21.2 |
| TypeScript | 5.9 |
| Node.js | 22 |

## Installation et lancement

```bash
npm install
npm start
```

Puis ouvrir http://localhost:4200.

Autres commandes : `npm run build` (compilation) et `npm test` (test unitaire).

## Structure des composants

| Composant | Rôle |
| --- | --- |
| `App` | Composant racine : affiche le `Header` et le `router-outlet`. |
| `Header` | Affiche le titre et le menu de navigation, avec la page active mise en évidence. |
| `EventList` | Affiche la liste, gère le filtre par catégorie et les favoris avec des Signals. |
| `EventCard` | Présente un événement reçu par `input()` et signale le clic « favori » par `output()`. |
| `EventDetails` | Affiche l'événement correspondant à l'`id` de la route, ou un message s'il n'existe pas. |
| `About` | Présente l'application (chargé en lazy loading). |
| `NotFound` | Page affichée pour toute URL inconnue. |

```
src/app/
  data/events.data.ts     données, catégories et signal des favoris
  models/event.model.ts   interface EventItem
  header/  event-list/  event-card/  event-details/  about/  not-found/
  app.ts  app.config.ts  app.routes.ts
public/assets/            images des événements
```

Les événements sont placés dans `data/events.data.ts` car ils sont utilisés par `EventList`
(qui les stocke dans un Signal) et par `EventDetails`.

## Fonctionnalités réalisées

- 6 événements, 4 catégories, 2 événements gratuits
- Affichage avec `@for ... track`, `@empty`, `@if / @else`
- Pipes `date`, `currency`, `uppercase`
- Ajout et retrait des favoris avec compteur calculé (`computed`)
- Filtre par catégorie (la catégorie « Sport », sans événement, montre la liste vide)
- Routes `/events`, `/events/:id`, `/about`, `**` et redirection de l'URL vide
- Lazy loading de la page About avec `loadComponent()`
- Interface adaptée à l'ordinateur et au téléphone

Les favoris sont gardés en mémoire pendant la navigation et remis à zéro si la page est rechargée.

## Tests manuels

| Cas | Résultat attendu |
| --- | --- |
| Affichage initial (`/`) | Redirection vers `/events`, 6 cartes |
| Filtre « Atelier » | 2 cartes |
| Filtre « Sport » | « Aucun événement disponible » |
| Ajout / retrait d'un favori | Le bouton et le compteur changent |
| « Voir les détails » | Page `/events/:id` de l'événement choisi |
| `/events/99` | Message « Événement introuvable » |
| Menu | Le lien de la page active est mis en évidence |
| URL inconnue (`/abc`) | Page 404 |
| Première visite de `/about` | Un nouveau fichier JavaScript apparaît dans l'onglet Network |

## Captures d'écran

### Liste des événements
![Liste](docs/captures/liste.png)

### Détail d'un événement
![Détail](docs/captures/detail.png)

### Page introuvable
![404](docs/captures/page-introuvable.png)

### Version mobile
<img src="docs/captures/mobile.png" alt="Version mobile" width="300">
