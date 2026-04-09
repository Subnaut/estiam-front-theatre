import { Component } from '@angular/core';
import { Chat } from '../../services/chat';
import { ChatMessageList } from '../chat-message-list/chat-message-list';
import { ChatOptionButtons } from '../chat-option-buttons/chat-option-buttons';
import { ChatInput } from '../chat-input/chat-input';

@Component({
  selector: 'app-chat-widget',
  imports: [ChatMessageList, ChatOptionButtons, ChatInput],
  templateUrl: './chat-widget.html',
  styleUrl: './chat-widget.scss',
})
export class ChatWidget {
  constructor(public chatService: Chat) {}
}
