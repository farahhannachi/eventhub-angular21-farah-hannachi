import { Component, computed, input } from '@angular/core';
import { CurrencyPipe, DatePipe, UpperCasePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { EVENTS } from '../data/events.data';

@Component({
  selector: 'app-event-details',
  imports: [CurrencyPipe, DatePipe, UpperCasePipe, RouterLink],
  templateUrl: './event-details.html',
  styleUrl: './event-details.css',
})
export class EventDetails {
  // Reçoit le paramètre :id de la route grâce à withComponentInputBinding()
  readonly id = input.required<string>();

  readonly event = computed(() => EVENTS.find((item) => item.id === Number(this.id())));
}
