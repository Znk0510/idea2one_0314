"use client";

import React, { useState } from "react";
import { UserProfile } from "@/types";
import { X } from "lucide-react";

interface IcebreakerModalProps {
  user: UserProfile;
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (message: string) => Promise<void>;
}

export default function IcebreakerModal({ user, isOpen, onClose, onSubmit }: IcebreakerModalProps) {
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const isInvalid = message.trim().length === 0 || message.trim().length > 50;

  const handleSubmit = async () => {
    if (isInvalid) return;
    setIsSubmitting(true);
    try {
      // Simulate network request
      await new Promise(resolve => setTimeout(resolve, 500));
      await onSubmit(message.trim());
      setMessage(""); // Reset after success
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-[340px] p-6 shadow-xl relative animate-in fade-in zoom-in-95 duration-200">
        
        <button 
          onClick={onClose}
          disabled={isSubmitting}
          className="absolute right-4 top-4 text-gray-400 hover:text-gray-600 disabled:opacity-50"
        >
          <X size={20} />
        </button>

        <h3 className="text-xl font-bold text-gray-900 mb-1">想與 {user.name} 交流什麼？</h3>
        <p className="text-sm text-gray-500 mb-4">發送破冰訊息，展現你的交流誠意。</p>

        <div className="flex items-center gap-3 mb-4 p-3 bg-gray-50 rounded-xl border border-gray-100">
          <div 
            className="w-10 h-10 rounded-full bg-cover bg-center shrink-0"
            style={{ backgroundImage: `url(${user.avatarUrl})` }}
          />
          <div className="text-xs text-gray-600 line-clamp-2">
            "{user.bio}"
          </div>
        </div>

        <div className="relative">
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            disabled={isSubmitting}
            placeholder="嗨！我對你的...經歷很有興趣..."
            className={`w-full h-32 p-3 border rounded-xl text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50 disabled:opacity-50 ${
              message.length > 50 ? 'border-red-500 focus:ring-red-500' : 'border-gray-200'
            }`}
          />
          <div className={`absolute bottom-3 right-3 text-xs font-medium ${
            message.length > 50 ? 'text-red-500' : 'text-gray-400'
          }`}>
            {message.length} / 50
          </div>
        </div>

        {message.length > 50 && (
          <p className="text-red-500 text-xs mt-1">字數不可超過 50 字</p>
        )}

        <button
          onClick={handleSubmit}
          disabled={isInvalid || isSubmitting}
          className="w-full mt-4 bg-blue-600 text-white font-semibold py-3 rounded-xl shadow-sm hover:bg-blue-700 transition active:scale-95 disabled:opacity-50 disabled:bg-gray-300 disabled:active:scale-100 flex items-center justify-center gap-2"
        >
          {isSubmitting ? (
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            "確認送出"
          )}
        </button>
      </div>
    </div>
  );
}
