import { Injectable } from '@nestjs/common';
import { ConnectedUser, UserDto } from './user.types';

@Injectable()
export class UsersService {
    private connectedUsers = new Map<string, ConnectedUser>();

    addUser(socketId: string, nickname: string): ConnectedUser | null {
        if (this.isNicknameTaken(nickname)) {
            return null; // Nickname no disponible
        }

        const user: ConnectedUser = {
            id: socketId,
            nickname: nickname
        }

        this.connectedUsers.set(socketId, user);
        return user;
    }

    removeUser(socketId: string): string | null {
        // this.users.delete(socketId);
        const user = this.connectedUsers.get(socketId);
        if (!user) return null;
        this.connectedUsers.delete(socketId);
        return user.nickname;
    }

    getUsers(): UserDto[] {
        return Array.from(this.connectedUsers.values()).map((u) => ({
            id: u.id,
            nickname: u.nickname,
            status: 'online'
        }));
    }

    getUser(socketId: string): ConnectedUser | undefined {
        return this.connectedUsers.get(socketId);
    }

    getOnlineUsers(): ConnectedUser[] {
        return Array.from(this.connectedUsers.values());
    }

    isNicknameTaken(nickname: string): boolean {
        const normalized = nickname.trim().toLowerCase();
        for (const u of this.connectedUsers.values()) {
            if (u.nickname.trim().toLowerCase() === normalized) return true;
        }
        return false;
    }
}
