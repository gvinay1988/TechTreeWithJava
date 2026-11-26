import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AsyncPipe } from '@angular/common';
import { Store } from '@ngrx/store';
import { logout, toggleSidebar } from '../../core/store/auth.actions';
import { selectAuthUser, selectSidebarCollapsed } from '../../core/store/auth.selectors';

@Component({
  selector: 'app-dashboard-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, AsyncPipe],
  templateUrl: './dashboard-layout.component.html',
  styleUrl: './dashboard-layout.component.scss'
})
export class DashboardLayoutComponent {
  private readonly store = inject(Store);

  readonly user$ = this.store.select(selectAuthUser);
  readonly sidebarCollapsed$ = this.store.select(selectSidebarCollapsed);

  readonly navItems = [
    { label: 'Home', route: '/dashboard/home', icon: 'H' },
    { label: 'Analytics', route: '/dashboard/analytics', icon: 'A' },
    { label: 'Users', route: '/dashboard/users', icon: 'U' },
    { label: 'Settings', route: '/dashboard/settings', icon: 'S' }
  ];

  toggleSidebar(): void {
    this.store.dispatch(toggleSidebar());
  }

  onLogout(): void {
    this.store.dispatch(logout());
  }
}
