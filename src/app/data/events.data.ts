import { signal } from '@angular/core';
import { EventItem } from '../models/event.model';

// Données locales : aucune API ni base de données.
export const EVENTS: EventItem[] = [
  {
    id: 1,
    title: 'Atelier TypeScript',
    category: 'Atelier',
    date: '2027-01-16',
    place: 'Campus ESPRIT, salle A12',
    price: 0,
    imageUrl: 'assets/typescript.svg',
    description: 'Découverte de TypeScript : types, interfaces et classes à travers des exercices pratiques.',
  },
  {
    id: 2,
    title: 'Conférence IA et société',
    category: 'Conférence',
    date: '2027-01-23',
    place: 'Amphithéâtre principal',
    price: 0,
    imageUrl: 'assets/ia.svg',
    description: "Échange sur les usages de l'intelligence artificielle et ses enjeux éthiques.",
  },
  {
    id: 3,
    title: 'Rencontre des clubs',
    category: 'Rencontre',
    date: '2027-02-06',
    place: 'Espace étudiant',
    price: 5,
    imageUrl: 'assets/clubs.svg',
    description: 'Une après-midi pour découvrir les clubs, rencontrer leurs membres et les rejoindre.',
  },
  {
    id: 4,
    title: 'Hackathon Web',
    category: 'Compétition',
    date: '2027-02-20',
    place: 'Laboratoire informatique',
    price: 20,
    imageUrl: 'assets/hackathon.svg',
    description: 'Vingt-quatre heures en équipe pour concevoir et présenter une application web.',
  },
  {
    id: 5,
    title: 'Atelier Git et GitHub',
    category: 'Atelier',
    date: '2027-03-06',
    place: 'Salle B05',
    price: 10,
    imageUrl: 'assets/git.svg',
    description: 'Apprendre les commits, les branches et le travail collaboratif avec GitHub.',
  },
  {
    id: 6,
    title: 'Conférence Cybersécurité',
    category: 'Conférence',
    date: '2027-03-20',
    place: 'Amphithéâtre B',
    price: 8,
    imageUrl: 'assets/securite.svg',
    description: 'Les bonnes pratiques pour protéger ses comptes, ses données et ses applications.',
  },
];

// Aucun événement « Sport » pour le moment : ce filtre permet de tester la liste vide.
export const CATEGORIES = ['Tous', 'Atelier', 'Conférence', 'Rencontre', 'Compétition', 'Sport'];

// Signal déclaré hors du composant : les favoris sont conservés quand on change de page.
export const favoriteIds = signal<number[]>([]);
