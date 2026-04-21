import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: 'posts', loadComponent: () => import('./posts/posts').then((m) => m.Posts) },
  {
    path: 'todos',
    loadComponent: () => import('./todo-list/todo-list').then((m) => m.TodoListComponent),
  },
  { path: 'about', loadComponent: () => import('./about/about').then((m) => m.About) },
  { path: '', loadComponent: () => import('./home/home').then((m) => m.Home) },
];
