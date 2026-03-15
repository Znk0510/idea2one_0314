import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AppState, RequestItem, ChatRoom, ChatMessage } from '../types';
import { MOCK_DECK, USER_KAI } from '../mocks/data';

interface AppStore extends AppState {
  setSwipeQuota: (quota: number) => void;
  decreaseQuota: () => void;
  setCoins: (coins: number) => void;
  removeUserFromDeck: (userId: string) => void;
  addRequest: (request: RequestItem) => void;
  acceptRequest: (requestId: string) => void;
  declineRequest: (requestId: string) => void;
  addMessage: (roomId: string, message: ChatMessage) => void;
  updateCurrentUser: (updates: Partial<typeof USER_KAI>) => void;
}

export const useAppStore = create<AppStore>()(
  persist(
    (set) => ({
      currentUser: USER_KAI,
      swipeQuota: 5,
      coins: 300,
      
      // Let's ensure User B (Jason) is conceptually sending an invite to us for testing Inbox
      deck: MOCK_DECK,
      requests: [
        {
          id: 'req_init_mock',
          senderId: 'u_002', // Jason Lin
          receiverId: 'u_001', // Kai us
          icebreakerMessage: 'Kai 你好！看到你目前在做結合 AI 的專案，不知道介面設計上有沒有我可以幫忙看看的？',
          status: 'pending',
          createdAt: new Date().toISOString()
        }
      ],
      chatRooms: [],

      setSwipeQuota: (quota) => set({ swipeQuota: quota }),
      decreaseQuota: () => set((state) => ({ swipeQuota: Math.max(0, state.swipeQuota - 1) })),
      setCoins: (coins) => set({ coins }),
      removeUserFromDeck: (userId) =>
        set((state) => ({ deck: state.deck.filter((u) => u.id !== userId) })),
      addRequest: (request) =>
        set((state) => ({ requests: [...state.requests, request] })),
        
      acceptRequest: (requestId) =>
        set((state) => {
          const req = state.requests.find(r => r.id === requestId);
          if (!req) return state;

          const newRoom: ChatRoom = {
            id: `room_${Date.now()}`,
            participantIds: [req.senderId, req.receiverId],
            messages: [
              {
                id: `msg_${Date.now()}`,
                senderId: req.senderId,
                text: req.icebreakerMessage,
                timestamp: req.createdAt
              }
            ]
          };

          return {
            requests: state.requests.filter(r => r.id !== requestId),
            chatRooms: [...state.chatRooms, newRoom]
          };
        }),

      declineRequest: (requestId) =>
        set((state) => ({
          requests: state.requests.filter(r => r.id !== requestId)
        })),

      addMessage: (roomId, message) =>
        set((state) => ({
          chatRooms: state.chatRooms.map(room => 
            room.id === roomId 
              ? { ...room, messages: [...room.messages, message] }
              : room
          )
        })),

      updateCurrentUser: (updates) =>
        set((state) => ({
          currentUser: { ...state.currentUser, ...updates }
        }))
    }),
    {
      name: 'career-swipe-storage',
    }
  )
);
