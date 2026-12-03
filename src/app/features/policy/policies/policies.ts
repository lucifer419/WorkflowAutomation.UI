import { Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Subject, Observable } from 'rxjs';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { Auth } from '../../../core/auth';
import { PolicyService } from '../../../shared/services/policy';
import { PolicyDocument } from '../../../shared/models/policy.model';
import { Pagination } from '../../../shared/components/pagination/pagination';

@Component({
  selector: 'app-policies',
  imports: [DatePipe, FormsModule, Pagination],
  templateUrl: './policies.html',
  styleUrl: './policies.css',
})
export class Policies implements OnInit {
  private policyService = inject(PolicyService);
  private auth = inject(Auth);
  private destroyRef = inject(DestroyRef);

  policies = signal<PolicyDocument[]>([]);
  page = signal(1);
  totalPages = signal(0);
  totalCount = signal(0);
  error = signal('');

  // Upload/Replace/Re-index/Delete sirf Admin ko (role api/Auth/me se)
  isAdmin = signal(false);

  // chal rahi admin action: 'upload' ya policy id (spinner + buttons disable)
  busy = signal<'upload' | number | null>(null);

  // toast message
  toast = signal<{ text: string; type: 'success' | 'error' } | null>(null);
  private toastTimer?: ReturnType<typeof setTimeout>;

  search = '';
  pageSize = 10;
  private searchChanged = new Subject<string>();

  // file picker ko upload aur replace dono ke liye use karte hain
  private replaceTarget: PolicyDocument | null = null;

  private readonly maxFileSize = 20 * 1024 * 1024;

  ngOnInit() {
    this.auth.me().subscribe({
      next: (me) => this.isAdmin.set(me.role?.toLowerCase() === 'admin'),
      error: (err) => console.error(err),
    });

    // search box debounce: typing rukne ke 400ms baad hi API call
    this.searchChanged
      .pipe(debounceTime(400), distinctUntilChanged(), takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.load(1));

    this.load(1);
  }

  onSearch(value: string) {
    this.searchChanged.next(value.trim());
  }

  load(page: number) {
    this.policyService.search(this.search.trim(), page, this.pageSize).subscribe({
      next: (data) => {
        this.policies.set(data.items);
        this.page.set(data.page);
        this.totalPages.set(data.totalPages);
        this.totalCount.set(data.totalCount);
        this.error.set('');
      },
      error: (err) => {
        console.error(err);
        this.error.set('Failed to load policies');
      },
    });
  }

  view(p: PolicyDocument) {
    this.policyService.openFile(p.id);
  }

  download(p: PolicyDocument) {
    this.policyService.downloadFile(p.id, p.fileName);
  }

  // --- Admin actions ---

  pickFile(input: HTMLInputElement, target: PolicyDocument | null) {
    this.replaceTarget = target;
    input.value = '';
    input.click();
  }

  onFileSelected(input: HTMLInputElement) {
    const file = input.files?.[0];
    if (!file) return;

    // client-side check: sirf .pdf aur 20 MB se chhoti
    if (!file.name.toLowerCase().endsWith('.pdf')) {
      this.showToast('Only .pdf files are allowed.', 'error');
      return;
    }
    if (file.size > this.maxFileSize) {
      this.showToast('File must be smaller than 20 MB.', 'error');
      return;
    }

    const target = this.replaceTarget;
    if (target) {
      this.run(target.id, this.policyService.replace(target.id, file), `"${target.title}" replaced.`);
    } else {
      this.run('upload', this.policyService.upload(file), 'Policy uploaded.');
    }
  }

  reindex(p: PolicyDocument) {
    this.run(p.id, this.policyService.reindex(p.id), `"${p.title}" re-indexed.`);
  }

  delete(p: PolicyDocument) {
    if (!confirm(`Delete "${p.title}"?`)) return;
    this.run(p.id, this.policyService.delete(p.id), `"${p.title}" deleted.`);
  }

  // har admin action ka common flow: spinner -> success par list refresh / error toast
  private run(key: 'upload' | number, request: Observable<unknown>, successText: string) {
    this.busy.set(key);
    request.subscribe({
      next: () => {
        this.busy.set(null);
        this.showToast(successText, 'success');
        this.load(key === 'upload' ? 1 : this.page());
      },
      error: (err) => {
        this.busy.set(null);
        this.showToast(err?.error?.message ?? 'Something went wrong.', 'error');
      },
    });
  }

  private showToast(text: string, type: 'success' | 'error') {
    clearTimeout(this.toastTimer);
    this.toast.set({ text, type });
    this.toastTimer = setTimeout(() => this.toast.set(null), 4000);
  }
}
