import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Chat } from '../../services/chat';
import { ChatWidget } from '../chat-widget/chat-widget';

@Component({
  selector: 'app-chat-launcher',
  imports: [CommonModule, ChatWidget],
  templateUrl: './chat-launcher.html',
  styleUrl: './chat-launcher.scss',
})
export class ChatLauncher {
  constructor(public chatService: Chat) {}
}
