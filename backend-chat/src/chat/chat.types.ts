export interface ChatMessage {
    user: string;
    message: string;
    timestamp: string;
    type: 'chat' | 'system';
}