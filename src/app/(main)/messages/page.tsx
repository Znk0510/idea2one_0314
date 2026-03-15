"use client";

import React from "react";
import Link from "next/link";
import { useAppStore } from "@/store/useAppStore";
import { USER_JASON, MOCK_DECK } from "@/mocks/data";

export default function MessagesListPage() {
  const { chatRooms, currentUser } = useAppStore();

  return (
    <div className="flex flex-col h-full bg-gray-50 p-4 pb-24 overflow-y-auto">
      <h1 className="text-2xl font-bold mb-6 text-gray-900">聊天室</h1>

      {chatRooms.length === 0 ? (
        <div className="flex flex-col items-center justify-center flex-1 text-gray-400">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
            💬
          </div>
          <p>尚無進行中的對話</p>
          <p className="text-sm mt-1">去探索配對或至邀請匣接受邀請吧！</p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {chatRooms.map(room => {
            // Find the other participant
            const otherParticipantId = room.participantIds.find(id => id !== currentUser.id);
            const otherUser = [USER_JASON, ...MOCK_DECK].find(u => u.id === otherParticipantId);
            
            if (!otherUser) return null;

            const lastMessage = room.messages[room.messages.length - 1];

            return (
              <Link 
                key={room.id}
                href={`/messages/${room.id}`} 
                className="w-full bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4 hover:bg-gray-50 transition active:scale-[0.98]"
              >
                <div 
                  className="w-12 h-12 rounded-full bg-cover bg-center shrink-0"
                  style={{ backgroundImage: `url(${otherUser.avatarUrl})` }}
                />
                <div className="flex-1 text-left overflow-hidden">
                  <div className="flex justify-between items-baseline mb-1">
                    <h3 className="font-bold text-gray-900 text-base leading-none">{otherUser.name}</h3>
                    {lastMessage && (
                      <span className="text-xs text-gray-400 shrink-0">
                        {new Date(lastMessage.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-500 line-clamp-1">
                    {lastMessage ? lastMessage.text : "開始你們的對話吧！"}
                  </p>
                </div>
              </Link>
            )
          })}
        </div>
      )}
    </div>
  );
}
