import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './features/auth/components/navbar/navbar';
import { ChatLauncher } from './features/chatbot/components/chat-launcher/chat-launcher';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, ChatLauncher],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {}
