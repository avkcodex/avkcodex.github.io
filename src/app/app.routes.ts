import { Routes } from '@angular/router';

export const routes: Routes = [
 {
    path: 'home',
    loadComponent: () =>
      import('./home/home')
        .then(m => m.HomeComponent)
  },
  {
    path: 'about',
    loadComponent: () =>
      import('./about/about')
        .then(m => m.AboutComponent)
  },
  {
    path: 'portfolio',
    loadComponent: () =>
      import('./portfolio/portfolio')
        .then(m => m.PortfolioComponent)
  },
   {
    path: 'bookmarks',
    loadComponent: () =>
      import('./features/bookmarks/components/bookmark-pages/bookmark-pages')
        .then(m => m.BookmarkPagesComponent)
  },
  {
    path: 'contact',
    loadComponent: () =>
      import('./contact/contact')
        .then(m => m.ContactComponent)
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  }
];
