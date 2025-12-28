import { Routes } from '@angular/router';

import { isNotAuthGuard } from './core/guards/is-not-auth.guard';
import { isAuthGuard } from './core/guards/is-auth.guard';

export const routes: Routes = [
  { 
    path: 'auth', 
    loadChildren: () => import('./features/authentication/auth.routes'),
    canActivate: [isNotAuthGuard],
  },
  { 
    path: 'home',
    loadChildren: () => import('./features/in-app/in-app.routes'),
    canActivate: [isAuthGuard],
  },
  { path: '', redirectTo: 'auth', pathMatch: 'full' },
];
