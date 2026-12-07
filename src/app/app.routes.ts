import type { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadChildren: () => import('./pages/tabs/tabs.routes').then((m) => m.routes),
  },
  {
    path: 'trainingprogramm',
    loadComponent: () => import('./pages/trainingprogramm/trainingprogramm.page').then((m) => m.TrainingprogrammPage),
  },
];
