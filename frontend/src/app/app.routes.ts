import { Routes } from '@angular/router';
import { authGuard, guestGuard } from './core/guards/auth.guard';
import { LoginComponent } from './features/login/login.component';
import { DashboardLayoutComponent } from './features/dashboard/dashboard-layout.component';
import { HomeComponent } from './features/dashboard/pages/home/home.component';
import { AnalyticsComponent } from './features/dashboard/pages/analytics/analytics.component';
import { UsersComponent } from './features/dashboard/pages/users/users.component';
import { SettingsComponent } from './features/dashboard/pages/settings/settings.component';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
  {
    path: 'login',
    component: LoginComponent,
    canActivate: [guestGuard]
  },
  {
    path: 'dashboard',
    component: DashboardLayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'home' },
      { path: 'home', component: HomeComponent },
      { path: 'analytics', component: AnalyticsComponent },
      { path: 'users', component: UsersComponent },
      { path: 'settings', component: SettingsComponent }
    ]
  },
  { path: '**', redirectTo: 'dashboard' }
];
