"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { ChevronLeft, Send } from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import { USER_JASON, MOCK_DECK } from "@/mocks/data";
import { useRouter } from "next/navigation";

export default function SingleChatRoomPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const { chatRooms, currentUser, addMessage } = useAppStore();
  const [inputText, setInputText] = useState("");
  
  const bottomRef = useRef<HTMLDivElement>(null);

  const room = chatRooms.find(r => r.id === params.id);
  
  useEffect(() => {
    if (!room) {
      router.replace("/messages");
    }
  }, [room, router]);

  useEffect(() => {
    // Scroll to bottom when messages change
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [room?.messages]);

  if (!room) return null;

  const otherParticipantId = room.participantIds.find(id => id !== currentUser.id);
  const otherUser = [USER_JASON, ...MOCK_DECK].find(u => u.id === otherParticipantId);

  const handleSend = () => {
    if (!inputText.trim()) return;

    addMessage(room.id, {
      id: `msg_new_${Date.now()}`,
      senderId: currentUser.id,
      text: inputText.trim(),
      timestamp: new Date().toISOString()
    });
    
    setInputText("");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-50 relative w-full overflow-hidden">
      {/* Header */}
      <div className="h-[65px] bg-white border-b px-4 flex items-center shadow-sm shrink-0 z-50">
        <Link 
          href="/messages" 
          className="p-2 -ml-2 mr-2 text-gray-600 hover:text-gray-900 transition"
        >
          <ChevronLeft size={28} />
        </Link>
        <div className="flex items-center gap-3">
          <div 
            className="w-9 h-9 rounded-full bg-cover bg-center shrink-0 border"
            style={{ backgroundImage: `url(${otherUser?.avatarUrl})` }}
          />
          <div className="flex flex-col">
            <span className="font-bold text-gray-900 leading-tight">{otherUser?.name}</span>
            <span className="text-xs text-gray-500 leading-tight">{otherUser?.status.split(' / ')[0]}</span>
          </div>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto px-4 py-6 flex flex-col gap-4">
        {room.messages.map(msg => {
          const isMe = msg.senderId === currentUser.id;
          
          return (
            <div key={msg.id} className={`flex w-full ${isMe ? 'justify-end' : 'justify-start'}`}>
              <div 
                className={`max-w-[75%] px-4 py-2.5 rounded-2xl text-[15px] leading-relaxed break-words shadow-sm relative ${
                  isMe 
                  ? 'bg-blue-600 text-white rounded-br-sm' 
                  : 'bg-white text-gray-800 border border-gray-100 rounded-bl-sm'
                }`}
              >
                {msg.text}
                <div className={`text-[10px] mt-1 text-right ${isMe ? 'text-blue-200' : 'text-gray-400'}`}>
                  {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>

      {/* Ghosting Banner */}
      {room.messages.length === 1 && room.messages[0].senderId !== currentUser.id && (
        <div className="px-4 pb-3 shrink-0">
          <div className="bg-blue-50 border border-blue-100 rounded-xl p-3 flex flex-col items-center justify-center text-center animate-in fade-in duration-500">
            <span className="text-sm text-blue-800 font-medium">
              {otherUser?.name} 正在等待你的回覆喔！<br/>簡單打個招呼吧 👋
            </span>
          </div>
        </div>
      )}

      {/* Input Area */}
      <div className="bg-white border-t p-3 pb-safe shrink-0 shadow-[0_-4px_10px_rgba(0,0,0,0.02)]">
        <div className="flex items-end gap-2 bg-gray-100 rounded-3xl p-1.5 focus-within:ring-2 focus-within:ring-blue-100 transition-shadow pr-2">
          <textarea 
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="輸入文字..." 
            className="flex-1 bg-transparent border-transparent px-3 py-2.5 text-[15px] resize-none focus:outline-none max-h-24 min-h-[44px]"
            rows={1}
          />
          <button 
            onClick={handleSend}
            disabled={!inputText.trim()}
            className="w-10 h-10 shrink-0 bg-blue-600 text-white rounded-full flex items-center justify-center mb-0.5 disabled:opacity-40 disabled:bg-gray-400 transition"
          >
            <Send size={18} className="translate-x-[-1px] translate-y-[1px]" />
          </button>
        </div>
      </div>
    </div>
  );
}
