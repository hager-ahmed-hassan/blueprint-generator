import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/generator/generator-page.component').then(module => module.GeneratorPageComponent)
  },
  { path: '**', redirectTo: '' }
];
