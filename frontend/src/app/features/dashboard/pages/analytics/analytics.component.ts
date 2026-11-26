import { Component } from '@angular/core';

@Component({
  selector: 'app-analytics',
  standalone: true,
  template: `
    <section class="page">
      <h2>Analytics</h2>
      <p>Track KPIs and usage trends from this screen.</p>
      <ul>
        <li>Monthly logins: 1,240</li>
        <li>Failed attempts: 18</li>
        <li>Average session: 24 min</li>
      </ul>
    </section>
  `,
  styles: `
    .page { background: #fff; border-radius: 12px; padding: 1.25rem; border: 1px solid #e2e8f0; }
    h2 { margin-top: 0; }
  `
})
export class AnalyticsComponent {}
