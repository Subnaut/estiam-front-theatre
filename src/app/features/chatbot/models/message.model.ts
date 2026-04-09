export type MessageSender = 'user' | 'bot';
export type MessageType = 'text' | 'options';

export interface ChatMessage {
  id: string;
  sender: MessageSender;
  content: string;
  type: MessageType;
  timestamp: Date;
}
