import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Auth } from '../../../core/auth';
import { PurchaseRequestService } from '../../../shared/services/purchaserequest';
import { PurchaseRequestModel } from '../../../shared/models/purchaserequest.model';
import { AttendanceWidget } from '../../../shared/components/attendance-widget/attendance-widget';
import { Icon } from '../../../shared/components/icon/icon';

@Component({
  selector: 'app-user-dashboard',
  imports: [RouterLink, DatePipe, AttendanceWidget, Icon],
  templateUrl: './user-dashboard.html',
  styleUrl: './user-dashboard.css',
})
export class UserDashboard implements OnInit {
  private purchaseRequestService = inject(PurchaseRequestService);
  private auth = inject(Auth);

  now = new Date();
  firstName = signal('');
  requests = signal<PurchaseRequestModel[]>([]);
  total = computed(() => this.requests().length);
  active = computed(() => this.requests().filter((r) => r.isactive).length);
  inactive = computed(() => this.total() - this.active());
  recent = computed(() => this.requests().slice(-5).reverse());

  // time ke hisaab se greeting
  greeting() {
    const hour = this.now.getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  }

  ngOnInit() {
    this.auth.me().subscribe({
      next: (me) => this.firstName.set(me.fullName.split(' ')[0]),
      error: (err) => console.error(err),
    });

    this.purchaseRequestService.getAll().subscribe({
      next: (data) => this.requests.set(data),
      error: (err) => console.error(err),
    });
  }
}
