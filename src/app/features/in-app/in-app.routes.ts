import { Routes } from '@angular/router';

const IN_APP_ROUTES: Routes = [
  { 
    path: '', 
    loadComponent: () => import('./layout/layout'),
    children: [
      {
        path: 'books',
        children: [
          { path: '', title: 'Libros', loadComponent: () => import('./book/search-books-page/search-books-page') },
          { path: ':id', loadComponent: () => import('./book/book-id-page/book-id-page') },
        ],
      },
      { 
        path: 'authors', 
        children:[
          { path: '', title: 'Autores', loadComponent: () => import('./author/authors-page/authors-page') },
          { path: ':id', loadComponent: () => import('./author/author-id-page/author-id-page') }
        ]
      },
      { 
        path: 'users',
        children: [
          { path: '', title: 'Usuarios', loadComponent: () => import('./users/users-page/users-page') },
          { path: ':id', loadComponent: ()=> import('./users/user-id-page/user-id-page') }
        ]
      },
      { path: 'loans', title: 'Préstamos', loadComponent: () => import('./loans-page/loans-page') },
      { path: 'profile', title: 'Perfil', loadComponent: () => import('./profile-page/profile-page') },
      { path: '', redirectTo: 'books', pathMatch: 'full' }
    ]
  }
];

export default IN_APP_ROUTES;