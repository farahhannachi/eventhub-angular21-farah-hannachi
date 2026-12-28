import { Routes } from '@angular/router';
import { EventList } from './event-list/event-list';
import { EventDetails } from './event-details/event-details';
import { NotFound } from './not-found/not-found';

export const routes: Routes = [
  { path: '', redirectTo: 'events', pathMatch: 'full' },
  { path: 'events', component: EventList, title: 'EventHub - Événements' },
  { path: 'events/:id', component: EventDetails, title: 'EventHub - Détail' },
  {
    // Lazy loading : le code de la page About est téléchargé à la première visite
    path: 'about',
    loadComponent: () => import('./about/about').then((m) => m.About),
    title: 'EventHub - À propos',
  },
  { path: '**', component: NotFound, title: 'EventHub - Page introuvable' },
];
