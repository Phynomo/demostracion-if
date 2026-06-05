import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./pages/presentation/presentation').then(m => m.Presentation)
    },
    {
        path: 'demo',
        loadComponent: () => import('./pages/home/home').then(m => m.Home)
    }
];
