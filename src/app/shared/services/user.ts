import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { User, UserRequest } from '../models/user.model';
import { PagedResult } from '../models/purchaserequest.model';

@Injectable({ providedIn: 'root' })
export class UserService {
  private http = inject(HttpClient);
  private apiUrl = 'https://localhost:7295/api/User/get-all-user';
  private baseUrl = 'https://localhost:7295/api/User';

  getAll() {
    return this.http.get<User[]>(this.apiUrl);
  }

  // search + pagination (GET api/User/search)
  search(search: string, page: number, pageSize: number) {
    let params = new HttpParams().set('page', page).set('pageSize', pageSize);
    if (search.trim()) params = params.set('search', search.trim());
    return this.http.get<PagedResult<User>>(`${this.baseUrl}/search`, { params });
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