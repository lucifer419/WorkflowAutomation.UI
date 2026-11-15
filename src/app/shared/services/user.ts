import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { User } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class UserService {
  private http = inject(HttpClient);
  private apiUrl = 'https://localhost:7295/api/User/get-all-user';

  getAll() {
    return this.http.get<User[]>(this.apiUrl);
  }
}