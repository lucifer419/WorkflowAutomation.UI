import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { timeout } from 'rxjs/operators';
import { PagedResult } from '../models/purchaserequest.model';
import { AskRequest, AskResponse, PolicyChat, PolicyChatMessage, PolicyDocument } from '../models/policy.model';

@Injectable({ providedIn: 'root' })
export class PolicyService {
  private http = inject(HttpClient);
  private baseUrl = 'https://localhost:7295/api/Policy';

  // jawab aane mein 10-60 sec lag sakte hain, isliye 5 min ka timeout
  private askTimeoutMs = 5 * 60 * 1000;

  search(search: string, page: number, pageSize: number) {
    let params = new HttpParams().set('page', page).set('pageSize', pageSize);
    if (search) params = params.set('search', search);
    return this.http.get<PagedResult<PolicyDocument>>(`${this.baseUrl}/search`, { params });
  }

  // PDF blob ke roop mein (token header chahiye, isliye seedha <a href> nahi chalega)
  getFile(id: number) {
    return this.http.get(`${this.baseUrl}/${id}/file`, { responseType: 'blob' });
  }

  // Admin: naya PDF upload (multipart field "file")
  upload(file: File) {
    const form = new FormData();
    form.append('file', file);
    return this.http.post<PolicyDocument>(this.baseUrl, form);
  }

  // Admin: existing policy ki file replace
  replace(id: number, file: File) {
    const form = new FormData();
    form.append('file', file);
    return this.http.put<PolicyDocument>(`${this.baseUrl}/${id}`, form);
  }

  // Admin: dobara index (embedding) karo
  reindex(id: number) {
    return this.http.post<PolicyDocument>(`${this.baseUrl}/${id}/reindex`, {});
  }

  // Admin: policy delete
  delete(id: number) {
    return this.http.delete<{ message: string }>(`${this.baseUrl}/${id}`);
  }

  // chat history (latest-first, paged)
  chats(page: number, pageSize: number) {
    const params = new HttpParams().set('page', page).set('pageSize', pageSize);
    return this.http.get<PagedResult<PolicyChat>>(`${this.baseUrl}/chats`, { params });
  }

  // ek chat ke saare messages
  chat(chatId: number) {
    return this.http.get<PolicyChatMessage[]>(`${this.baseUrl}/chats/${chatId}`);
  }

  deleteChat(chatId: number) {
    return this.http.delete<{ message: string }>(`${this.baseUrl}/chats/${chatId}`);
  }

  ask(request: AskRequest) {
    return this.http.post<AskResponse>(`${this.baseUrl}/ask`, request).pipe(timeout(this.askTimeoutMs));
  }

  // PDF ko naye tab mein kholta hai. Tab pehle hi (click ke waqt) khol lete hain,
  // warna async response ke baad browser popup block kar deta hai.
  openFile(id: number, page?: number) {
    const tab = window.open('', '_blank');
    this.getFile(id).subscribe({
      next: (blob) => {
        const url = URL.createObjectURL(blob);
        const target = page ? `${url}#page=${page}` : url;
        if (tab) tab.location.href = target;
        else window.open(target, '_blank');
      },
      error: () => tab?.close(),
    });
  }

  // PDF download (temporary <a download> se)
  downloadFile(id: number, fileName: string) {
    this.getFile(id).subscribe((blob) => {
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      a.click();
      URL.revokeObjectURL(url);
    });
  }
}
