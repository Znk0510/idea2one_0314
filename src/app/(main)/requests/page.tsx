"use client";

import React, { useState } from "react";
import { useAppStore } from "@/store/useAppStore";
import { USER_JASON, MOCK_DECK } from "@/mocks/data"; // fallback data lookup
import { Check, X } from "lucide-react";
import { useRouter } from "next/navigation";

export default function RequestsPage() {
  const { requests, acceptRequest, declineRequest } = useAppStore();
  const router = useRouter();
  
  // Exclude non-pending
  const pendingRequests = requests.filter(r => r.status === 'pending');

  const [animatingId, setAnimatingId] = useState<string | null>(null);

  const handleAction = (id: string, action: 'accept' | 'decline') => {
    setAnimatingId(id);
    setTimeout(() => {
      if (action === 'accept') {
        acceptRequest(id);
        // Show success and maybe route, but let's just let user click chat tab for UX now
      } else {
        declineRequest(id);
      }
      setAnimatingId(null);
    }, 400); // match animation duration
  };

  return (
    <div className="flex flex-col h-full bg-gray-50 p-4 pb-24 overflow-y-auto">
      <h1 className="text-2xl font-bold mb-6 text-gray-900">邀請匣</h1>

      {pendingRequests.length === 0 ? (
        <div className="flex flex-col items-center justify-center flex-1 text-gray-400">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
            📬
          </div>
          <p>目前尚無新邀請</p>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {pendingRequests.map(req => {
            // Find sender info from MOCK_DECK (since this is prototype)
            // If we sent it to someone else in explore and it comes here, senderId is Kai, but let's assume inbox is strictly receiving.
            const sender = [USER_JASON, ...MOCK_DECK].find(u => u.id === req.senderId);
            if (!sender) return null;

            const isAnimating = animatingId === req.id;

            return (
              <div 
                key={req.id} 
                className={`bg-white rounded-2xl p-4 shadow-sm border border-gray-100 transition-all duration-400
                  ${isAnimating ? 'scale-95 opacity-0' : 'scale-100 opacity-100'}
                `}
              >
                <div className="flex items-start gap-4 mb-4">
                  <div 
                    className="w-12 h-12 rounded-full bg-cover bg-center shrink-0"
                    style={{ backgroundImage: `url(${sender.avatarUrl})` }}
                  />
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-900">{sender.name}</h3>
                    <p className="text-xs text-gray-500">{sender.status}</p>
                  </div>
                </div>

                <div className="bg-gray-50 p-3 rounded-xl border border-gray-100 mb-4">
                  <p className="text-sm text-gray-700 leading-relaxed">"{req.icebreakerMessage}"</p>
                </div>

                <div className="flex gap-2">
                  <button 
                    onClick={() => handleAction(req.id, 'decline')}
                    className="flex-1 py-2.5 rounded-xl font-semibold text-gray-500 bg-gray-100 hover:bg-gray-200 active:scale-95 transition flex items-center justify-center gap-1"
                  >
                    <X size={18} /> 婉拒
                  </button>
                  <button 
                    onClick={() => handleAction(req.id, 'accept')}
                    className="flex-1 py-2.5 rounded-xl font-semibold text-white bg-blue-600 hover:bg-blue-700 active:scale-95 transition flex items-center justify-center gap-1"
                  >
                    <Check size={18} /> 接受
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
