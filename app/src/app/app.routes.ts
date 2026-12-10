import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () =>
      import('./features/dashboard/dashboard.component').then((m) => m.DashboardComponent),
    title: 'Ma · FitCoach Study',
  },
  {
    path: 'library',
    loadComponent: () =>
      import('./features/library/library.component').then((m) => m.LibraryComponent),
    title: 'Tananyag · FitCoach Study',
  },
  {
    path: 'library/:subjectId',
    loadComponent: () =>
      import('./features/library/library.component').then((m) => m.LibraryComponent),
    title: 'Tananyag · FitCoach Study',
  },
  {
    path: 'library/:subjectId/:chapterId',
    loadComponent: () =>
      import('./features/library/library.component').then((m) => m.LibraryComponent),
    title: 'Tananyag-olvasó · FitCoach Study',
  },
  {
    path: 'flashcards',
    loadComponent: () =>
      import('./features/flashcards/flashcards.component').then((m) => m.FlashcardsComponent),
    title: 'Zsebkártyák & Vizsga · FitCoach Study',
  },
  {
    path: 'latin-game',
    loadComponent: () =>
      import('./features/latin-game/latin-game.component').then((m) => m.LatinGameComponent),
    title: 'Anatomia Latina · FitCoach Study',
  },
  {
    path: 'anatomia-3d',
    loadComponent: () =>
      import('./features/anatomy-3d/anatomy-3d.component').then((m) => m.Anatomy3DComponent),
    title: 'Anatomia 3D · FitCoach Study',
  },
  {
    path: 'stats',
    loadComponent: () =>
      import('./features/stats/stats.component').then((m) => m.StatsComponent),
    title: 'Profil & Statisztika · FitCoach Study',
  },
  {
    path: '**',
    redirectTo: '',
  },
];
