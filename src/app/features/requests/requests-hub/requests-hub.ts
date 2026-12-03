import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MyRequests } from '../../user/my-requests/my-requests';
import { MyLeaves } from '../../leave/my-leaves/my-leaves';

type RequestTab = 'purchase' | 'leave';

// "My Requests" hub: Purchase aur Leave dono ki list, tab ?type= query param mein rehta hai
@Component({
  selector: 'app-requests-hub',
  imports: [MyRequests, MyLeaves],
  template: `
    <div class="tab-bar">
      <div class="tabs">
        <button [class.active]="tab() === 'purchase'" (click)="select('purchase')">Purchase</button>
        <button [class.active]="tab() === 'leave'" (click)="select('leave')">Leave</button>
      </div>
    </div>

    @if (tab() === 'purchase') {
      <app-my-requests />
    } @else {
      <app-my-leaves />
    }
  `,
  styleUrl: '../request-tabs.css',
})
export class RequestsHub {
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  tab = signal<RequestTab>(this.route.snapshot.queryParamMap.get('type') === 'leave' ? 'leave' : 'purchase');

  select(tab: RequestTab) {
    this.tab.set(tab);
    // URL mein tab yaad rahe (refresh/back par wahi tab khule)
    this.router.navigate([], { relativeTo: this.route, queryParams: { type: tab }, replaceUrl: true });
  }
}
