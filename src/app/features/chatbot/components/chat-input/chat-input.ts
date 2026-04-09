import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Chat } from '../../services/chat';

@Component({
  selector: 'app-chat-input',
  imports: [FormsModule],
  templateUrl: './chat-input.html',
  styleUrl: './chat-input.scss',
})
export class ChatInput {
  text = '';

  constructor(public chatService: Chat) {}

  submit(): void {
    if (!this.text.trim() || !this.chatService.isInputEnabled()) return;
    this.chatService.sendMessage(this.text);
    this.text = '';
  }
}
