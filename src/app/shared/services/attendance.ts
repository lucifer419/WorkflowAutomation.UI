import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { AttendanceModel, TeamAttendanceModel, TodayAttendanceModel } from '../models/attendance.model';
import { PagedResult } from '../models/purchaserequest.model';

@Injectable({ providedIn: 'root' })
export class AttendanceService {
  private http = inject(HttpClient);
  private baseUrl = 'https://localhost:7295/api/Attendance';

  checkIn() {
    return this.http.post<AttendanceModel>(`${this.baseUrl}/check-in`, {});
  }

  checkOut() {
    return this.http.post<AttendanceModel>(`${this.baseUrl}/check-out`, {});
  }

  // aaj ke saare sessions + totalMinutes + isCheckedIn
  today() {
    return this.http.get<TodayAttendanceModel>(`${this.baseUrl}/today`);
  }

  // apni history (paged); year + month do to sirf wahi mahina
  my(page: number, pageSize: number, year?: number, month?: number) {
    let params = new HttpParams().set('page', page).set('pageSize', pageSize);
    if (year && month) params = params.set('year', year).set('month', month);
    return this.http.get<PagedResult<AttendanceModel>>(`${this.baseUrl}/my`, { params });
  }

  // manager ki team ka aaj ka attendance status
  teamToday() {
    return this.http.get<TeamAttendanceModel[]>(`${this.baseUrl}/team-today`);
  }
}
