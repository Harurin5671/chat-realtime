import { Injectable } from '@nestjs/common';
import { ChatMessage } from './chat.types';

@Injectable()
export class ChatService {
    private messages: ChatMessage[] = [];

    createMessage(user: string, message: string, type: ChatMessage['type'] = 'chat'): ChatMessage {
        const msg: ChatMessage = { user, message, timestamp: new Date().toISOString(), type };

        this.messages.push(msg);

        return msg;
    }

    getRecentMessages(limit = 50): ChatMessage[] {
        return this.messages.slice(-limit);
    }
}
