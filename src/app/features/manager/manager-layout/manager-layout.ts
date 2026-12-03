import { Component, OnInit, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Auth, Me } from '../../../core/auth';
import { Icon } from '../../../shared/components/icon/icon';

@Component({
  selector: 'app-manager-layout',
  imports: [RouterLink, RouterLinkActive, RouterOutlet, Icon],
  templateUrl: './manager-layout.html',
  styleUrl: '../../user/user-layout/user-layout.css', // user panel jaisa hi layout
})
export class ManagerLayout implements OnInit {
  private auth = inject(Auth);
  private router = inject(Router);

  // sidebar ke neeche user chip ke liye (naam + initials)
  me = signal<Me | null>(null);

  ngOnInit() {
    this.auth.me().subscribe({
      next: (data) => this.me.set(data),
      error: (err) => console.error(err),
    });
  }

  initials() {
    return (this.me()?.fullName ?? '').split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase();
  }

  logout() {
    this.auth.logout().subscribe(() => this.router.navigate(['/login']));
  }
}
