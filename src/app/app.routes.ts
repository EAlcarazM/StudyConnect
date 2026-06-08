import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'groups',
    pathMatch: 'full',
  },
  {
    path: 'groups',
    loadComponent: () => import('./pages/groups/groups.page').then(m => m.GroupsPage)
  },
  {
    path: 'group-detail/:id',
    loadComponent: () => import('./pages/group-detail/group-detail.page').then(m => m.GroupDetailPage)
  },
  {
    path: 'notes/:groupId',
    loadComponent: () => import('./pages/notes/notes.page').then(m => m.NotesPage)
  }
];