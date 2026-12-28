import { Component, computed, signal } from '@angular/core';
import { EventCard } from '../event-card/event-card';
import { CATEGORIES, EVENTS, favoriteIds } from '../data/events.data';
import { EventItem } from '../models/event.model';

@Component({
  selector: 'app-event-list',
  imports: [EventCard],
  templateUrl: './event-list.html',
  styleUrl: './event-list.css',
})
export class EventList {
  readonly categories = CATEGORIES;
  readonly events = signal<EventItem[]>(EVENTS);
  readonly selectedCategory = signal('Tous');
  readonly favorites = favoriteIds;

  // Valeurs calculées automatiquement à partir des signals
  readonly favoriteCount = computed(() => this.favorites().length);
  readonly filteredEvents = computed(() => {
    const category = this.selectedCategory();
    return category === 'Tous'
      ? this.events()
      : this.events().filter((event) => event.category === category);
  });

  selectCategory(category: string): void {
    this.selectedCategory.set(category);
  }

  toggleFavorite(id: number): void {
    this.favorites.update((ids) =>
      ids.includes(id) ? ids.filter((favoriteId) => favoriteId !== id) : [...ids, id],
    );
  }
}
