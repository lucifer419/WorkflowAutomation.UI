import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CreateRequest } from '../../user/create-request/create-request';
import { ApplyLeave } from '../../leave/apply-leave/apply-leave';

type RequestTab = 'purchase' | 'leave';

// "New Request" hub: Purchase ya Leave form, tab ?type= query param mein rehta hai
@Component({
  selector: 'app-new-request',
  imports: [CreateRequest, ApplyLeave],
  template: `
    <div class="tab-bar">
      <div class="tabs">
        <button [class.active]="tab() === 'purchase'" (click)="select('purchase')">Purchase</button>
        <button [class.active]="tab() === 'leave'" (click)="select('leave')">Leave</button>
      </div>
    </div>

    @if (tab() === 'purchase') {
      <app-create-request />
    } @else {
      <app-apply-leave />
    }
  `,
  styleUrl: '../request-tabs.css',
})
export class NewRequest {
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  tab = signal<RequestTab>(this.route.snapshot.queryParamMap.get('type') === 'leave' ? 'leave' : 'purchase');

  select(tab: RequestTab) {
    this.tab.set(tab);
    // URL mein tab yaad rahe (refresh/back par wahi tab khule)
    this.router.navigate([], { relativeTo: this.route, queryParams: { type: tab }, replaceUrl: true });
  }
}
