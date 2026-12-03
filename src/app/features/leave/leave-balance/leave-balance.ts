import { Component, OnInit, inject, signal } from '@angular/core';
import { LeaveService } from '../../../shared/services/leave';
import { LeaveBalance as LeaveBalanceModel } from '../../../shared/models/leave.model';

// Apply Leave aur My Leaves ke upar dikhne wale balance cards (current year)
@Component({
  selector: 'app-leave-balance',
  template: `
    @if (data(); as d) {
      <div class="balance">
        @for (b of d.balances; track b.leaveType) {
          <div class="card">
            <span class="type">{{ b.leaveType }}</span>
            @if (b.remaining !== null) {
              <strong [class.low]="b.remaining <= 0">{{ b.remaining }}<small> / {{ b.quota }}</small></strong>
              <span class="sub">left in {{ d.year }}</span>
            } @else {
              <strong class="nolimit">No limit</strong>
              <span class="sub">{{ b.approved }} taken in {{ d.year }}</span>
            }
            @if (b.pending) {
              <span class="pending">{{ b.pending }} pending</span>
            }
          </div>
        }
      </div>
    }
  `,
  styles: [`
    :host { display: block; }
    .balance { max-width: 1000px; margin: 0 auto 20px; display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 12px; }
    .card { display: flex; flex-direction: column; gap: 4px; padding: 14px 16px; background: white; border: 1px solid #e2e8f0; border-radius: 10px; }
    .type { color: #64748b; font-size: 13px; font-weight: 600; }
    strong { color: #1e293b; font-size: 22px; }
    strong small { color: #94a3b8; font-size: 14px; font-weight: 500; }
    strong.low { color: #dc2626; }
    strong.nolimit { font-size: 16px; color: #475569; }
    .sub { color: #94a3b8; font-size: 12px; }
    .pending { align-self: flex-start; padding: 2px 8px; border-radius: 20px; font-size: 11px; font-weight: 600; color: #92400e; background: #fef3c7; }
  `],
})
export class LeaveBalance implements OnInit {
  private leaveService = inject(LeaveService);

  data = signal<LeaveBalanceModel | null>(null);

  ngOnInit() {
    this.load();
  }

  // parent leave apply/cancel ke baad dobara bula sakta hai
  load() {
    this.leaveService.balance().subscribe({
      next: (res) => this.data.set(res),
      error: (err) => console.error(err),
    });
  }
}
