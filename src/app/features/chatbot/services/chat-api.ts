import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

export interface ChatResponse {
  message: string;
}

@Injectable({ providedIn: 'root' })
export class ChatApi {
  // TODO: remplacer par l'URL réelle du back-end
  private readonly apiUrl = 'http://localhost:3000/api/chat';

  constructor(private http: HttpClient) {}

  sendInitialPrompt(promptKey: string): Promise<ChatResponse> {
    return firstValueFrom(
      this.http.post<ChatResponse>(`${this.apiUrl}/init`, { promptKey })
    );
  }

  sendMessage(text: string): Promise<ChatResponse> {
    return firstValueFrom(
      this.http.post<ChatResponse>(`${this.apiUrl}/message`, { text })
    );
  }
}
