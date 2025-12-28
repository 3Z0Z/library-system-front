import { Routes } from "@angular/router";

const AUTH_ROUTES: Routes = [
  { 
    path: '', 
    loadComponent: () => import('./layout/layout'),
    children: [
      { path: 'login', title: 'Iniciar sesión', loadComponent: () => import('./login-page/login-page') },
      { path: 'register', title: 'Regristro', loadComponent: () => import('./register-page/register-page') },
      { path: '', redirectTo: 'login', pathMatch: 'full' }
    ]
  }
];

export default AUTH_ROUTES;
