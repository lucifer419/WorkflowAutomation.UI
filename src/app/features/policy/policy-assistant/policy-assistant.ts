import { Component, ElementRef, OnInit, inject, signal, viewChild } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PolicyService } from '../../../shared/services/policy';
import { PolicyChat, PolicyChatMessage, PolicySource } from '../../../shared/models/policy.model';
import { MarkdownPipe } from '../../../shared/pipes/markdown';

@Component({
  selector: 'app-policy-assistant',
  imports: [DatePipe, FormsModule, MarkdownPipe],
  templateUrl: './policy-assistant.html',
  styleUrl: './policy-assistant.css',
})
export class PolicyAssistant implements OnInit {
  private policyService = inject(PolicyService);

  // --- sidebar (chat history) ---
  chats = signal<PolicyChat[]>([]);
  private chatsPage = 0;
  private chatsTotalPages = 1;
  private chatsPageSize = 20;
  loadingChats = signal(false);

  // --- chat window ---
  chatId = signal<number | null>(null);
  messages = signal<PolicyChatMessage[]>([]);
  sending = signal(false);
  loadingChat = signal(false);
  error = signal('');

  question = '';
  readonly maxLength = 2000;

  private messagesBox = viewChild<ElementRef<HTMLElement>>('messagesBox');

  ngOnInit() {
    this.reloadChats();
  }

  // sidebar ko pehle page se dobara load karo
  reloadChats() {
    this.chatsPage = 0;
    this.chatsTotalPages = 1;
    this.chats.set([]);
    this.loadMoreChats();
  }

  loadMoreChats() {
    if (this.loadingChats() || this.chatsPage >= this.chatsTotalPages) return;
    this.loadingChats.set(true);
    this.policyService.chats(this.chatsPage + 1, this.chatsPageSize).subscribe({
      next: (data) => {
        this.chats.update((list) => [...list, ...data.items]);
        this.chatsPage = data.page;
        this.chatsTotalPages = data.totalPages;
        this.loadingChats.set(false);
      },
      error: (err) => {
        console.error(err);
        this.loadingChats.set(false);
      },
    });
  }

  // sidebar ke neeche tak scroll hone par agla page
  onChatsScroll(el: HTMLElement) {
    if (el.scrollTop + el.clientHeight >= el.scrollHeight - 40) this.loadMoreChats();
  }

  newChat() {
    this.chatId.set(null);
    this.messages.set([]);
    this.question = '';
    this.error.set('');
  }

  openChat(chat: PolicyChat) {
    if (this.sending() || chat.id === this.chatId()) return;
    this.chatId.set(chat.id);
    this.messages.set([]);
    this.error.set('');
    this.loadingChat.set(true);
    this.policyService.chat(chat.id).subscribe({
      next: (data) => {
        this.messages.set(data);
        this.loadingChat.set(false);
        this.scrollToBottom();
      },
      error: (err) => {
        this.loadingChat.set(false);
        this.error.set(err?.error?.message ?? 'Failed to load chat.');
      },
    });
  }

  deleteChat(chat: PolicyChat, event: Event) {
    event.stopPropagation();
    if (!confirm(`Delete chat "${chat.title}"?`)) return;
    this.policyService.deleteChat(chat.id).subscribe({
      next: () => {
        if (chat.id === this.chatId()) this.newChat();
        this.chats.update((list) => list.filter((c) => c.id !== chat.id));
      },
      error: (err) => this.error.set(err?.error?.message ?? 'Failed to delete chat.'),
    });
  }

  // Enter = send, Shift+Enter = nayi line
  onKeydown(event: KeyboardEvent) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.send();
    }
  }

  canSend() {
    const q = this.question.trim();
    return !this.sending() && q.length > 0 && q.length <= this.maxLength;
  }

  send() {
    if (!this.canSend()) return;
    const question = this.question.trim();
    const isNewChat = this.chatId() === null;

    // user ka message turant screen par
    this.messages.update((list) => [...list, { role: 'user', content: question, sources: [] }]);
    this.question = '';
    this.error.set('');
    this.sending.set(true);
    this.scrollToBottom();

    this.policyService.ask({ chatId: this.chatId(), question }).subscribe({
      next: (res) => {
        // response wala chatId save, taaki follow-up isi chat mein jaaye
        this.chatId.set(res.chatId);
        this.messages.update((list) => [...list, { role: 'assistant', content: res.answer, sources: res.sources ?? [] }]);
        this.sending.set(false);
        this.scrollToBottom();
        if (isNewChat) this.reloadChats();
      },
      error: (err) => {
        this.sending.set(false);
        this.error.set(
          err?.name === 'TimeoutError' ? 'The assistant took too long to respond. Please try again.' : err?.error?.message ?? 'Failed to get an answer.'
        );
      },
    });
  }

  // source chip click: PDF us page par kholo
  openSource(source: PolicySource) {
    this.policyService.openFile(source.documentId, source.page);
  }

  private scrollToBottom() {
    setTimeout(() => {
      const el = this.messagesBox()?.nativeElement;
      if (el) el.scrollTop = el.scrollHeight;
    });
  }
}
