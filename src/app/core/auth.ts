import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface ChangePasswordRequest {
  currentPassword: string;
  newPassword: string;
}

export interface Me {
  id: number;
  fullName: string;
  email: string;
  role: string;
  department: string;
  managerName?: string | null;
  profilePicture?: string | null;
}

export interface LoginResponse {
  token: string;
}

@Injectable({
  providedIn: 'root'
})
export class Auth {
  private http = inject(HttpClient);

  private apiUrl = 'https://localhost:7295/api/Auth'; //https://localhost:7295/api/Auth

  login(request: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/login`,  request
    ); 
  }

  // logged-in user ka profile token se (GET api/Auth/me)
  me() {
    return this.http.get<Me>(`${this.apiUrl}/me`);
  }

  // profile picture upload (POST api/Auth/profile-picture, multipart field "file")
  uploadProfilePicture(file: File) {
    const form = new FormData();
    form.append('file', file);
    return this.http.post<{ profilePicture: string }>(`${this.apiUrl}/profile-picture`, form);
  }

  // logged-in user ka password change (POST api/Auth/change-password)
  changePassword(request: ChangePasswordRequest) {
    return this.http.post(`${this.apiUrl}/change-password`, request);
  }

  // JWT ka payload (middle part) decode karke role nikalta hai
  getRole(): string | null {
    const token = localStorage.getItem('token');
    if (!token) return null;
    try {
      const payload = JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
      return payload['role']
        ?? payload['http://schemas.microsoft.com/ws/2008/06/identity/claims/role']
        ?? null;
    } catch {
      return null;
    }
  }

  // JWT se logged-in user ki id (NameIdentifier claim)
  getUserId(): number | null {
    const token = localStorage.getItem('token');
    if (!token) return null;
    try {
      const payload = JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
      const id = payload['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier'] ?? payload['nameid'] ?? payload['sub'];
      return id ? Number(id) : null;
    } catch {
      return null;
    }
  }

  // role ke hisab se home route
  homeRoute(): string {
    const role = this.getRole()?.toLowerCase();
    if (role === 'admin') return '/admin/dashboard';
    if (role === 'manager') return '/manager/dashboard';
    return '/user/dashboard';
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  // backend par token revoke karta hai; API fail ho tab bhi local token hata deta hai
  logout() {
    return this.http.post(`${this.apiUrl}/logout`, {}).pipe(
      catchError(() => of(null)),
      tap(() => localStorage.removeItem('token'))
    );
  }
  // observe the response from the backend and handle it accordingly
  //Observable ek asynchronous data stream represent karta hai, jisse hum API responses, multiple values aur errors handle kar sakte hain.
  //Task<string> → Login API call hui, token mila, task complete.
//Observable<string> → Token ek baar de sakta hai, ya kisi stream mein multiple strings alag-alag time par de sakta hai.
//Observable ki 3 extra capabilities jo humne discuss ki thi:
//- Multiple emissions — ek source se baar-baar values mil sakti hain.
//- Operators — map, filter, retry se data transform ya errors par retry kar sakte hain.
//- Unsubscribe — subscription band kar sakte hain; HTTP request cancellation supported hone par request bhi cancel ho sakti hai.
//Tere login API ke case mein Task<string> aur Observable<string> ka practical result similar hai.
//  Observable ka extra benefit har normal API call mein zaroori nahi hota.


}