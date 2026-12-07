import type { Routes } from '@angular/router';

import { TabsPage } from './tabs.page';

export const routes: Routes = [
  {
    path: 'tabs',
    component: TabsPage,
    children: [
      {
        path: 'home',
        loadComponent: () => import('../home/home.page').then((m) => m.HomePage),
      },
      {
        path: 'workout',
        loadComponent: () => import('../workout/workout.page').then((m) => m.WorkoutPage),
      },
      {
        path: 'exercises',
        loadComponent: () => import('../exercises/exercises.page').then((m) => m.ExercisesPage),
      },
      {
        path: 'trainingprogramm',
        loadComponent: () => import('../trainingprogramm/trainingprogramm.page').then((m) => m.TrainingprogrammPage),
      },
      {
        path: 'user-account',
        loadComponent: () => import('../user-account/user-account.page').then((m) => m.UserAccountPage),
      },
      {
        path: '',
        redirectTo: '/tabs/home',
        pathMatch: 'full',
      },
    ],
  },
  {
    path: '',
    redirectTo: '/tabs/home',
    pathMatch: 'full',
  },
];
