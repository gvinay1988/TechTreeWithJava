import { Component } from '@angular/core';

@Component({
  selector: 'app-users',
  standalone: true,
  template: `
    <section class="page">
      <h2>Users</h2>
      <table>
        <thead>
          <tr><th>Username</th><th>Role</th><th>Status</th></tr>
        </thead>
        <tbody>
          <tr><td>admin</td><td>ADMIN</td><td>Active</td></tr>
          <tr><td>john.doe</td><td>USER</td><td>Active</td></tr>
          <tr><td>jane.smith</td><td>USER</td><td>Inactive</td></tr>
        </tbody>
      </table>
    </section>
  `,
  styles: `
    .page { background: #fff; border-radius: 12px; padding: 1.25rem; border: 1px solid #e2e8f0; }
    h2 { margin-top: 0; }
    table { width: 100%; border-collapse: collapse; }
    th, td { text-align: left; padding: 0.75rem; border-bottom: 1px solid #e2e8f0; }
  `
})
export class UsersComponent {}
