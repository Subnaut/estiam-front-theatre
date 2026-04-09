import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'connexion',
    loadComponent: () => import('./features/auth/components/login/login').then(m => m.Login),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
