import { Component } from '@angular/core';
import { Chat } from '../../services/chat';
import { ChatOption, CHAT_OPTIONS } from '../../models/chat-option.model';

@Component({
  selector: 'app-chat-option-buttons',
  imports: [],
  templateUrl: './chat-option-buttons.html',
  styleUrl: './chat-option-buttons.scss',
})
export class ChatOptionButtons {
  readonly options: ChatOption[] = CHAT_OPTIONS;

  constructor(private chatService: Chat) {}

  select(option: ChatOption): void {
    this.chatService.selectOption(option);
  }
}
