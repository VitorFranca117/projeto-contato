import { Routes } from '@angular/router';
import { HomePage } from './pages/home/home.page';
import { ContatosPage } from './pages/contatos/contatos.page';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login/login.page').then((m) => m.LoginPage),
  },
  {
    path: 'home',
    component: HomePage, 
  },
  {
    path: 'contato',
    component: ContatosPage, 
  },
  {
    path: '**',
    redirectTo: 'login',
  },
];
