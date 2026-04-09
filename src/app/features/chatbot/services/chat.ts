import { Injectable, signal, computed } from '@angular/core';
import { ChatMessage } from '../models/message.model';
import { ChatOption } from '../models/chat-option.model';
import { ChatApi } from './chat-api';

@Injectable({ providedIn: 'root' })
export class Chat {
  readonly isOpen = signal(false);
  readonly isInputEnabled = signal(false);
  readonly isLoading = signal(false);
  readonly messages = signal<ChatMessage[]>([]);

  readonly hasMessages = computed(() => this.messages().length > 0);

  constructor(private api: ChatApi) {}

  toggleChat(): void {
    this.isOpen.update(v => !v);
  }

  async selectOption(option: ChatOption): Promise<void> {
    this.addMessage({ sender: 'user', content: option.label, type: 'text' });
    this.isLoading.set(true);

    try {
      const response = await this.api.sendInitialPrompt(option.promptKey);
      this.addMessage({ sender: 'bot', content: response.message, type: 'text' });
      this.isInputEnabled.set(true);
    } catch {
      this.addMessage({ sender: 'bot', content: "Une erreur est survenue. Veuillez réessayer.", type: 'text' });
    } finally {
      this.isLoading.set(false);
    }
  }

  async sendMessage(text: string): Promise<void> {
    if (!text.trim()) return;
    this.addMessage({ sender: 'user', content: text, type: 'text' });
    this.isLoading.set(true);

    try {
      const response = await this.api.sendMessage(text);
      this.addMessage({ sender: 'bot', content: response.message, type: 'text' });
    } catch {
      this.addMessage({ sender: 'bot', content: "Une erreur est survenue. Veuillez réessayer.", type: 'text' });
    } finally {
      this.isLoading.set(false);
    }
  }

  private addMessage(partial: Omit<ChatMessage, 'id' | 'timestamp'>): void {
    const message: ChatMessage = {
      ...partial,
      id: crypto.randomUUID(),
      timestamp: new Date(),
    };
    this.messages.update(msgs => [...msgs, message]);
  }
}
