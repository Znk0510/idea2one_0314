export type Tag = string;

export interface UserProfile {
  id: string;
  name: string;
  status: string;           // e.g., "台大社會系 大三 / Google SWE"
  exploreTags: Tag[];       // 限制 3 個
  shareTags: Tag[];         // 限制 3 個
  bio: string;
  avatarUrl: string;
}

export interface RequestItem {
  id: string;
  senderId: string;
  receiverId: string;
  icebreakerMessage: string;
  status: 'pending' | 'accepted' | 'declined';
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
}

export interface ChatRoom {
  id: string;
  participantIds: string[];
  messages: ChatMessage[];
}

export interface AppState {
  currentUser: UserProfile;
  swipeQuota: number;       // 今日剩餘次數，預設 5
  coins: number;            // 預設給予 300 供測試
  deck: UserProfile[];      // 待滑動的卡片池
  requests: RequestItem[];  // 收到的邀請
  chatRooms: ChatRoom[];    // 進行中的對話
}
