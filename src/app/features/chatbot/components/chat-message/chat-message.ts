import { Component, input } from '@angular/core';
import { ChatMessage as ChatMessageModel } from '../../models/message.model';

@Component({
  selector: 'app-chat-message',
  imports: [],
  templateUrl: './chat-message.html',
  styleUrl: './chat-message.scss',
})
export class ChatMessage {
  message = input.required<ChatMessageModel>();
}
