import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Auth } from '../../../core/auth';

@Component({
  selector: 'app-manager-layout',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './manager-layout.html',
  styleUrl: '../../user/user-layout/user-layout.css', // user panel jaisa hi layout
})
export class ManagerLayout {
  private auth = inject(Auth);
  private router = inject(Router);

  logout() {
    this.auth.logout().subscribe(() => this.router.navigate(['/login']));
  }
}
