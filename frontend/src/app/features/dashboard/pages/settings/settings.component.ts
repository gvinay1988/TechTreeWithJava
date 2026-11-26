import { Component } from '@angular/core';

@Component({
  selector: 'app-settings',
  standalone: true,
  template: `
    <section class="page">
      <h2>Settings</h2>
      <p>Configure application preferences and security options.</p>
      <label><input type="checkbox" checked /> Enable email notifications</label>
      <label><input type="checkbox" /> Two-factor authentication</label>
    </section>
  `,
  styles: `
    .page { background: #fff; border-radius: 12px; padding: 1.25rem; border: 1px solid #e2e8f0; display: grid; gap: 0.75rem; }
    h2 { margin-top: 0; }
    label { display: flex; align-items: center; gap: 0.5rem; }
  `
})
export class SettingsComponent {}
