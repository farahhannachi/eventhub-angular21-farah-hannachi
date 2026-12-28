import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `
    <h1>404 - Page introuvable</h1>
    <p>La page demandée n'existe pas.</p>
    <a routerLink="/events">Retour aux événements</a>
  `,
})
export class NotFound {}
