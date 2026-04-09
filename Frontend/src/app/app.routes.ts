import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: '/tasks', pathMatch: 'full' },
  { path: 'tasks', loadComponent: () => import('./tasks/tasks.component').then(m => m.TasksComponent) },
  { path: 'tasks/new', loadComponent: () => import('./task-form/task-form.component').then(m => m.TaskFormComponent) },
  { path: 'tasks/edit/:id', loadComponent: () => import('./task-form/task-form.component').then(m => m.TaskFormComponent) }
];