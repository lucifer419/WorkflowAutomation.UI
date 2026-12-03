import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { AuditLogModel, PagedResult } from '../models/purchaserequest.model';

@Injectable({ providedIn: 'root' })
export class AuditLogService {
  private http = inject(HttpClient);
  private apiUrl = 'https://localhost:7295/api/AuditLog';

  getAll(page: number, pageSize: number, entityType?: string, entityId?: number | null, actorUserId?: number | null) {
    let params = new HttpParams().set('page', page).set('pageSize', pageSize);
    if (entityType) params = params.set('entityType', entityType);
    if (entityId) params = params.set('entityId', entityId);
    if (actorUserId) params = params.set('actorUserId', actorUserId);
    return this.http.get<PagedResult<AuditLogModel>>(this.apiUrl, { params });
  }
}
