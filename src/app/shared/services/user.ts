import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { User, UserRequest } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class UserService {
  private http = inject(HttpClient);
  private apiUrl = 'https://localhost:7295/api/User/get-all-user';
  private baseUrl = 'https://localhost:7295/api/User';

  getAll() {
    return this.http.get<User[]>(this.apiUrl);
  }

  getById(id: number) {
    return this.http.get<User>(`${this.baseUrl}/${id}`);
  }

  create(user: UserRequest) {
    return this.http.post<User>(this.baseUrl, user);
  }

  update(id: number, user: UserRequest) {
    return this.http.put<User>(`${this.baseUrl}/${id}`, user);
  }

  delete(id: number) {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}