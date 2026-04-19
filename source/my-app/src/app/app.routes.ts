import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: 'posts', loadComponent: () => import('./posts/posts').then((m) => m.Posts) },
  { path: 'about', loadComponent: () => import('./about/about').then((m) => m.About) },
];
