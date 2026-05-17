import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: '',
    redirectTo: 'post',
    pathMatch: 'full',
  },
  {
    path: 'post',
    loadComponent: () => import('./pages/post/post.page').then(m => m.PostPage)
  },
  {
    path: 'form-page',
    loadComponent: () =>
      import('./pages/form-page/form-page.page').then(m => m.FormPagePage)
  },
];
