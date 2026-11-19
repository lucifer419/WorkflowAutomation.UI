import { Component, OnInit, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuditLogModel } from '../../../shared/models/purchaserequest.model';
import { AuditLogService } from '../../../shared/services/auditlog';
import { Pagination } from '../../../shared/components/pagination/pagination';

@Component({
  selector: 'app-audit-log',
  imports: [FormsModule, DatePipe, Pagination],
  templateUrl: './audit-log.html',
  styleUrl: './audit-log.css',
})
export class AuditLog implements OnInit {
  private auditLogService = inject(AuditLogService);

  logs = signal<AuditLogModel[]>([]);
  page = signal(1);
  totalPages = signal(0);
  totalCount = signal(0);
  error = signal('');

  entityType = '';
  entityId: number | null = null;
  actorUserId: number | null = null;
  pageSize = 10;

  ngOnInit() {
    this.load(1);
  }

  load(page: number) {
    this.auditLogService
      .getAll(page, this.pageSize, this.entityType, this.entityId, this.actorUserId)
      .subscribe({
        next: (data) => {
          this.logs.set(data.items);
          this.page.set(data.page);
          this.totalPages.set(data.totalPages);
          this.totalCount.set(data.totalCount);
          this.error.set('');
        },
        error: (err) => {
          console.error(err);
          this.error.set('Failed to load audit log');
        },
      });
  }

  clearFilters() {
    this.entityType = '';
    this.entityId = null;
    this.actorUserId = null;
    this.load(1);
  }
}
