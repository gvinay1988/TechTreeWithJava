import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { Store } from '@ngrx/store';
import { selectAuthUser } from '../../../../core/store/auth.selectors';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [AsyncPipe],
  template: `
    <section class="page">
      <h2>Dashboard Home</h2>
      @if (user$ | async; as user) {
        <p>Welcome, {{ user.fullName }} ({{ user.role }})</p>
      }
      <div class="cards">
        <article><h3>Total Users</h3><p>128</p></article>
        <article><h3>Active Sessions</h3><p>42</p></article>
        <article><h3>Reports</h3><p>16</p></article>
      </div>
    </section>
  `,
  styles: `
    .page h2 { margin-top: 0; }
    .cards {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
      gap: 1rem;
    }
    article {
      background: #fff;
      border-radius: 12px;
      padding: 1rem;
      border: 1px solid #e2e8f0;
    }
    article p { font-size: 1.5rem; margin: 0.5rem 0 0; font-weight: 700; }
  `
})
export class HomeComponent {
  private readonly store = inject(Store);
  readonly user$ = this.store.select(selectAuthUser);
}
