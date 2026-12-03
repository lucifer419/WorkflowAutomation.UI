import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Auth, Me } from '../../core/auth';

@Component({
  selector: 'app-profile',
  imports: [FormsModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile implements OnInit {
  private auth = inject(Auth);

  user = signal<Me | null>(null);
  error = signal('');
  message = signal('');

  currentPassword = '';
  newPassword = '';
  confirmPassword = '';

  ngOnInit() {
    this.auth.me().subscribe({
      next: (data) => this.user.set(data),
      error: () => this.error.set('Failed to load profile.'),
    });
  }

  // profile picture ka full URL (relative path ho to backend base URL lagata hai)
  picUrl() {
    const pic = this.user()?.profilePicture;
    if (!pic) return '';
    return pic.startsWith('http') ? pic : `https://localhost:7295${pic}`;
  }

  initials() {
    return (this.user()?.fullName ?? '').split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase();
  }

  onFileSelected(event: Event) {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;

    this.error.set('');
    this.message.set('');

    if (!file.type.startsWith('image/') || file.size > 2 * 1024 * 1024) {
      this.error.set('Please select an image up to 2 MB.');
      return;
    }

    this.auth.uploadProfilePicture(file).subscribe({
      next: (res) => {
        this.user.update((u) => (u ? { ...u, profilePicture: res.profilePicture } : u));
        this.message.set('Profile picture updated.');
      },
      error: (err) => this.error.set(err?.error?.message ?? 'Failed to upload picture.'),
    });
  }

  changePassword() {
    this.error.set('');
    this.message.set('');

    if (this.newPassword !== this.confirmPassword) {
      this.error.set('New password and confirm password do not match.');
      return;
    }

    this.auth.changePassword({
      currentPassword: this.currentPassword,
      newPassword: this.newPassword,
    }).subscribe({
      next: () => {
        this.message.set('Password changed successfully.');
        this.currentPassword = this.newPassword = this.confirmPassword = '';
      },
      error: (err) => this.error.set(err?.error?.message ?? err?.error ?? 'Failed to change password.'),
    });
  }
}
