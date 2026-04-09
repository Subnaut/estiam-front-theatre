import { Component, effect, ElementRef, viewChild } from '@angular/core';
import { Chat } from '../../services/chat';
import { ChatMessage } from '../chat-message/chat-message';

@Component({
  selector: 'app-chat-message-list',
  imports: [ChatMessage],
  templateUrl: './chat-message-list.html',
  styleUrl: './chat-message-list.scss',
})
export class ChatMessageList {
  private scrollContainer = viewChild<ElementRef>('scrollContainer');

  constructor(public chatService: Chat) {
    effect(() => {
      this.chatService.messages();
      setTimeout(() => {
        const el = this.scrollContainer()?.nativeElement;
        if (el) el.scrollTop = el.scrollHeight;
      }, 0);
    });
  }
}
