import { OnGatewayDisconnect, SubscribeMessage, WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { UsersService } from 'src/users/users.service';
import { ChatService } from 'src/chat/chat.service';
import { ChatMessage } from 'src/chat/chat.types';
import { ConnectedUser } from 'src/users/user.types';

@WebSocketGateway({
  cors: { origin: "*" }
})
export class ChatGateway implements OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  constructor(
    private readonly userService: UsersService,
    private readonly chatService: ChatService
  ) {}

  @SubscribeMessage('join')
  handleJoin(client: Socket, nickname: string) {
    const normalizedNickname = typeof nickname === 'string' ? nickname.trim() : '';

    if (normalizedNickname.length < 3 || normalizedNickname.length > 20) {
        client.emit('nickname-taken', `El nickname debe tener entre 3 y 20 caracteres.`);
        return;
    }

    const user: ConnectedUser | null = this.userService.addUser(client.id, normalizedNickname);

    if (!user) {
        // Emitir evento de error al cliente específico
        client.emit('nickname-taken', `El nickname "${nickname}" ya está en uso. Por favor, elige otro.`);
        return;
    }

    client.emit('join-success');
    
    this.server.emit('users', this.userService.getUsers());

    this.server.emit('message', this.chatService.createMessage('System', `${user.nickname} joined the chat`, 'system'));
  }

  @SubscribeMessage('message')
  handleMessage(client: Socket, message: string) {
    const user: ConnectedUser | undefined = this.userService.getUser(client.id);

    if(!user) return;

    const normalizedMessage = typeof message === 'string' ? message.trim() : '';
    if (!normalizedMessage) return;
    if (normalizedMessage.length > 500) return;

    const chatMessage: ChatMessage = this.chatService.createMessage(user.nickname, normalizedMessage, 'chat');

    this.server.emit('message', chatMessage);
  }

  handleDisconnect(client: Socket) {
    const disconnectedNickname = this.userService.removeUser(client.id);
    if(!disconnectedNickname) return;

    this.server.emit('users', this.userService.getUsers());
    this.server.emit(
      'message',
      this.chatService.createMessage('System', `${disconnectedNickname} left the chat`, 'system'),
    );
  }
}
