import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { ChatService } from '@services/ChatService';

export interface Message {
  id: string;
  text: string;
  userId: string;
  timestamp: number;
  type: 'text' | 'image' | 'video' | 'audio';
  mediaUrl?: string;
  isRead: boolean;
}

export interface ChatRoom {
  id: string;
  name: string;
  participants: string[];
  lastMessage?: Message;
  unreadCount: number;
  isActive: boolean;
}

export interface ChatState {
  rooms: ChatRoom[];
  currentRoom: ChatRoom | null;
  messages: { [roomId: string]: Message[] };
  loading: boolean;
  error: string | null;
  isConnected: boolean;
  typingUsers: { [roomId: string]: string[] };
}

const initialState: ChatState = {
  rooms: [],
  currentRoom: null,
  messages: {},
  loading: false,
  error: null,
  isConnected: false,
  typingUsers: {},
};

export const fetchChatRooms = createAsyncThunk(
  'chat/fetchRooms',
  async (_, { rejectWithValue }) => {
    try {
      const rooms = await ChatService.getRooms();
      return rooms;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchMessages = createAsyncThunk(
  'chat/fetchMessages',
  async (roomId: string, { rejectWithValue }) => {
    try {
      const messages = await ChatService.getMessages(roomId);
      return { roomId, messages };
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const sendMessage = createAsyncThunk(
  'chat/sendMessage',
  async ({ roomId, message }: { roomId: string; message: Partial<Message> }, { rejectWithValue }) => {
    try {
      const sentMessage = await ChatService.sendMessage(roomId, message);
      return { roomId, message: sentMessage };
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    setCurrentRoom: (state, action: PayloadAction<ChatRoom>) => {
      state.currentRoom = action.payload;
    },
    addMessage: (state, action: PayloadAction<{ roomId: string; message: Message }>) => {
      const { roomId, message } = action.payload;
      if (!state.messages[roomId]) {
        state.messages[roomId] = [];
      }
      state.messages[roomId].push(message);
      
      // Update last message in room
      const room = state.rooms.find(r => r.id === roomId);
      if (room) {
        room.lastMessage = message;
        if (room.id !== state.currentRoom?.id) {
          room.unreadCount += 1;
        }
      }
    },
    markMessageAsRead: (state, action: PayloadAction<{ roomId: string; messageId: string }>) => {
      const { roomId, messageId } = action.payload;
      const message = state.messages[roomId]?.find(m => m.id === messageId);
      if (message) {
        message.isRead = true;
      }
      
      // Reset unread count for current room
      if (state.currentRoom?.id === roomId) {
        const room = state.rooms.find(r => r.id === roomId);
        if (room) {
          room.unreadCount = 0;
        }
      }
    },
    setConnectionStatus: (state, action: PayloadAction<boolean>) => {
      state.isConnected = action.payload;
    },
    addTypingUser: (state, action: PayloadAction<{ roomId: string; userId: string }>) => {
      const { roomId, userId } = action.payload;
      if (!state.typingUsers[roomId]) {
        state.typingUsers[roomId] = [];
      }
      if (!state.typingUsers[roomId].includes(userId)) {
        state.typingUsers[roomId].push(userId);
      }
    },
    removeTypingUser: (state, action: PayloadAction<{ roomId: string; userId: string }>) => {
      const { roomId, userId } = action.payload;
      if (state.typingUsers[roomId]) {
        state.typingUsers[roomId] = state.typingUsers[roomId].filter(id => id !== userId);
      }
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchChatRooms.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchChatRooms.fulfilled, (state, action) => {
        state.loading = false;
        state.rooms = action.payload;
      })
      .addCase(fetchChatRooms.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(fetchMessages.fulfilled, (state, action) => {
        const { roomId, messages } = action.payload;
        state.messages[roomId] = messages;
      })
      .addCase(sendMessage.fulfilled, (state, action) => {
        const { roomId, message } = action.payload;
        if (!state.messages[roomId]) {
          state.messages[roomId] = [];
        }
        state.messages[roomId].push(message);
      });
  },
});

export const {
  setCurrentRoom,
  addMessage,
  markMessageAsRead,
  setConnectionStatus,
  addTypingUser,
  removeTypingUser,
  clearError,
} = chatSlice.actions;

export default chatSlice.reducer;
