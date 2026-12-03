import { Component, inject, signal, viewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { LeaveBalance } from '../leave-balance/leave-balance';
import { LeaveService } from '../../../shared/services/leave';
import { LEAVE_TYPES, LeaveRequestDTO } from '../../../shared/models/leave.model';

// New Request page ke "Leave" tab ka form
@Component({
  selector: 'app-apply-leave',
  imports: [FormsModule, LeaveBalance],
  templateUrl: './apply-leave.html',
  // form ka style create-request (purchase) wala hi
  styleUrls: ['../../user/create-request/create-request.css', './apply-leave.css'],
})
export class ApplyLeave {
  private leaveService = inject(LeaveService);
  private balance = viewChild(LeaveBalance);

  leaveTypes = LEAVE_TYPES;
  form: LeaveRequestDTO = this.emptyForm();
  saving = signal(false);
  formError = signal('');

  // form ke hisab se din (dono din gine jaate hain), sirf preview ke liye
  formDays(): number {
    if (!this.form.fromDate || !this.form.toDate) return 0;
    const diff = (Date.parse(this.form.toDate) - Date.parse(this.form.fromDate)) / 86400000;
    return diff >= 0 ? diff + 1 : 0;
  }

  submit() {
    this.formError.set('');
    if (this.form.toDate < this.form.fromDate) {
      this.formError.set('To date cannot be before from date.');
      return;
    }
    this.saving.set(true);
    this.leaveService.create(this.form).subscribe({
      next: (res) => {
        this.saving.set(false);
        alert('Leave applied successfully. ID: ' + res.id);
        this.form = this.emptyForm();
        this.balance()?.load(); // pending badh gaya
      },
      error: (err) => {
        console.error(err);
        this.saving.set(false);
        // backend 400 par { message } bhejta hai
        this.formError.set(err.error?.message ?? 'Failed to apply leave');
      },
    });
  }

  private emptyForm(): LeaveRequestDTO {
    return { leaveType: 'Casual', fromDate: '', toDate: '', reason: '' };
  }
}
