import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';

export const DASHBOARD_ROUTES: Routes = [
  { path: '', component: HomeComponent },
  {
    path: 'rooms/:hotelId',
    loadComponent: () =>
      import('../shared/components/rooms-list/rooms-list.component').then(
        (c) => c.RoomsListComponent,
      ),
  },
  {
    path: 'reservations',
    loadComponent: () =>
      import(
        '../shared/components/reservations-list/reservations-list.component'
      ).then((c) => c.ReservationsListComponent),
  },
  {
    path: 'profile',
    loadComponent: () =>
      import('../profile/profile.component').then((c) => c.ProfileComponent),
  },
];
