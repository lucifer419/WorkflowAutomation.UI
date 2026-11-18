import { Component, OnInit, inject, signal } from '@angular/core';
import { UserService } from '../../../shared/services/user';
import { User } from '../../../shared/models/user.model';

@Component({
  selector: 'app-manager-team',
  imports: [],
  templateUrl: './manager-team.html',
  styleUrls: ['../../user/my-requests/my-requests.css'], // same table style
})
export class ManagerTeam implements OnInit {
  private userService = inject(UserService);

  users = signal<User[]>([]);
  loading = signal(true);
  error = signal('');

  ngOnInit() {
    this.userService.getAll().subscribe({
      next: (data) => {
        this.users.set(data);
        this.loading.set(false);
      },
      error: (err) => {
        console.error(err);
        this.error.set('Failed to load users');
        this.loading.set(false);
      },
    });
  }
}
