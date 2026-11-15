import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Department } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class DepartmentService {
  private http = inject(HttpClient);
  private apiUrl = 'https://localhost:7295/api/Department/get-all-dept';

  getAll() {
    return this.http.get<Department[]>(this.apiUrl);
  }
}