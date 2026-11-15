import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {Department, Role } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class RoleService {
  private http = inject(HttpClient);
  private apiUrl = 'https://localhost:7295/api/Role/get-all-roles';

  getAll() {
    return this.http.get<Role[]>(this.apiUrl);
  }
}