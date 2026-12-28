import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  template: `
    <h1>À propos d'EventHub</h1>
    <p>
      EventHub est l'application d'une association étudiante. Elle présente ses activités :
      ateliers, conférences, rencontres et compétitions.
    </p>
    <p>Vous pouvez filtrer les événements, consulter leurs détails et choisir vos favoris.</p>
  `,
})
export class About {}
