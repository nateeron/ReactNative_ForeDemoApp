import { io, Socket } from 'socket.io-client';
import { Message, ChatRoom } from '@store/slices/chatSlice';

export interface ChatMessage {
  id: string;
  text: string;
  userId: string;
  roomId: string;
  timestamp: number;
  type: 'text' | 'image' | 'video' | 'audio';
  mediaUrl?: string;
}

export interface TypingEvent {
  roomId: string;
  userId: string;
  isTyping: boolean;
}

class ChatService {
  private socket: Socket | null = null;
  private isConnected: boolean = false;
  private messageCallbacks: ((message: Message) => void)[] = [];
  private typingCallbacks: ((event: TypingEvent) => void)[] = [];
  private connectionCallbacks: ((connected: boolean) => void)[] = [];

  constructor() {
    this.initializeSocket();
  }

  private initializeSocket() {
    this.socket = io('wss://socket.yourapp.com', {
      transports: ['websocket'],
      autoConnect: false,
    });

    this.socket.on('connect', () => {
      this.isConnected = true;
      this.notifyConnectionChange(true);
      console.log('Connected to chat server');
    });

    this.socket.on('disconnect', () => {
      this.isConnected = false;
      this.notifyConnectionChange(false);
      console.log('Disconnected from chat server');
    });

    this.socket.on('message', (message: Message) => {
      this.notifyMessageReceived(message);
    });

    this.socket.on('typing', (event: TypingEvent) => {
      this.notifyTypingEvent(event);
    });

    this.socket.on('error', (error) => {
      console.error('Socket error:', error);
    });
  }

  async connect(userId: string, token: string): Promise<void> {
    if (this.socket && !this.isConnected) {
      this.socket.auth = { userId, token };
      this.socket.connect();
    }
  }

  async disconnect(): Promise<void> {
    if (this.socket && this.isConnected) {
      this.socket.disconnect();
    }
  }

  async getRooms(): Promise<ChatRoom[]> {
    try {
      const response = await fetch('https://api.yourapp.com/chat/rooms', {
        headers: {
          'Authorization': `Bearer ${await this.getToken()}`,
        },
      });
      
      if (!response.ok) {
        throw new Error('Failed to fetch chat rooms');
      }
      
      const data = await response.json();
      return data.rooms;
    } catch (error) {
      console.error('Error fetching chat rooms:', error);
      throw error;
    }
  }

  async getMessages(roomId: string, limit: number = 50, offset: number = 0): Promise<Message[]> {
    try {
      const response = await fetch(
        `https://api.yourapp.com/chat/rooms/${roomId}/messages?limit=${limit}&offset=${offset}`,
        {
          headers: {
            'Authorization': `Bearer ${await this.getToken()}`,
          },
        }
      );
      
      if (!response.ok) {
        throw new Error('Failed to fetch messages');
      }
      
      const data = await response.json();
      return data.messages;
    } catch (error) {
      console.error('Error fetching messages:', error);
      throw error;
    }
  }

  async sendMessage(roomId: string, message: Partial<Message>): Promise<Message> {
    if (!this.socket || !this.isConnected) {
      throw new Error('Not connected to chat server');
    }

    return new Promise((resolve, reject) => {
      this.socket!.emit('send_message', { roomId, message }, (response: any) => {
        if (response.success) {
          resolve(response.message);
        } else {
          reject(new Error(response.error || 'Failed to send message'));
        }
      });
    });
  }

  async joinRoom(roomId: string): Promise<void> {
    if (!this.socket || !this.isConnected) {
      throw new Error('Not connected to chat server');
    }

    return new Promise((resolve, reject) => {
      this.socket!.emit('join_room', { roomId }, (response: any) => {
        if (response.success) {
          resolve();
        } else {
          reject(new Error(response.error || 'Failed to join room'));
        }
      });
    });
  }

  async leaveRoom(roomId: string): Promise<void> {
    if (!this.socket || !this.isConnected) {
      throw new Error('Not connected to chat server');
    }

    return new Promise((resolve, reject) => {
      this.socket!.emit('leave_room', { roomId }, (response: any) => {
        if (response.success) {
          resolve();
        } else {
          reject(new Error(response.error || 'Failed to leave room'));
        }
      });
    });
  }

  async sendTypingEvent(roomId: string, isTyping: boolean): Promise<void> {
    if (!this.socket || !this.isConnected) {
      return;
    }

    this.socket.emit('typing', { roomId, isTyping });
  }

  async markMessageAsRead(roomId: string, messageId: string): Promise<void> {
    try {
      const response = await fetch(
        `https://api.yourapp.com/chat/rooms/${roomId}/messages/${messageId}/read`,
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${await this.getToken()}`,
          },
        }
      );
      
      if (!response.ok) {
        throw new Error('Failed to mark message as read');
      }
    } catch (error) {
      console.error('Error marking message as read:', error);
      throw error;
    }
  }

  async createRoom(name: string, participants: string[]): Promise<ChatRoom> {
    try {
      const response = await fetch('https://api.yourapp.com/chat/rooms', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${await this.getToken()}`,
        },
        body: JSON.stringify({ name, participants }),
      });
      
      if (!response.ok) {
        throw new Error('Failed to create chat room');
      }
      
      const data = await response.json();
      return data.room;
    } catch (error) {
      console.error('Error creating chat room:', error);
      throw error;
    }
  }

  async uploadMedia(file: File, roomId: string): Promise<string> {
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('roomId', roomId);

      const response = await fetch('https://api.yourapp.com/chat/upload', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${await this.getToken()}`,
        },
        body: formData,
      });
      
      if (!response.ok) {
        throw new Error('Failed to upload media');
      }
      
      const data = await response.json();
      return data.mediaUrl;
    } catch (error) {
      console.error('Error uploading media:', error);
      throw error;
    }
  }

  // Event listeners
  onMessageReceived(callback: (message: Message) => void): void {
    this.messageCallbacks.push(callback);
  }

  onTypingEvent(callback: (event: TypingEvent) => void): void {
    this.typingCallbacks.push(callback);
  }

  onConnectionChange(callback: (connected: boolean) => void): void {
    this.connectionCallbacks.push(callback);
  }

  // Remove event listeners
  removeMessageListener(callback: (message: Message) => void): void {
    this.messageCallbacks = this.messageCallbacks.filter(cb => cb !== callback);
  }

  removeTypingListener(callback: (event: TypingEvent) => void): void {
    this.typingCallbacks = this.typingCallbacks.filter(cb => cb !== callback);
  }

  removeConnectionListener(callback: (connected: boolean) => void): void {
    this.connectionCallbacks = this.connectionCallbacks.filter(cb => cb !== callback);
  }

  // Notify callbacks
  private notifyMessageReceived(message: Message): void {
    this.messageCallbacks.forEach(callback => callback(message));
  }

  private notifyTypingEvent(event: TypingEvent): void {
    this.typingCallbacks.forEach(callback => callback(event));
  }

  private notifyConnectionChange(connected: boolean): void {
    this.connectionCallbacks.forEach(callback => callback(connected));
  }

  // Helper methods
  private async getToken(): Promise<string> {
    // This should get the token from your storage service
    // For now, return empty string
    return '';
  }

  getConnectionStatus(): boolean {
    return this.isConnected;
  }
}

export const chatService = new ChatService();
export default chatService;
