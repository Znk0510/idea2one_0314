"use client";

import React, { useState, useEffect } from "react";
import { UserProfile } from "@/types";
import { X } from "lucide-react";

interface EditProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserProfile;
  onSave: (updates: Partial<UserProfile>) => void;
}

export default function EditProfileModal({ isOpen, onClose, user, onSave }: EditProfileModalProps) {
  const [exploreTags, setExploreTags] = useState<string>(user.exploreTags.join(", "));
  const [shareTags, setShareTags] = useState<string>(user.shareTags.join(", "));
  const [bio, setBio] = useState<string>(user.bio);

  useEffect(() => {
    if (isOpen) {
      setExploreTags(user.exploreTags.join(", "));
      setShareTags(user.shareTags.join(", "));
      setBio(user.bio);
    }
  }, [isOpen, user]);

  if (!isOpen) return null;

  const handleSave = () => {
    onSave({
      exploreTags: exploreTags.split(",").map(t => t.trim()).filter(Boolean),
      shareTags: shareTags.split(",").map(t => t.trim()).filter(Boolean),
      bio: bio.trim(),
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center bg-black/50 p-4 sm:items-center">
      <div className="bg-white rounded-t-3xl sm:rounded-3xl w-full max-w-[400px] p-6 shadow-2xl relative animate-in slide-in-from-bottom-10 sm:zoom-in-95 duration-200">
        
        <button 
          onClick={onClose}
          className="absolute right-5 top-5 text-gray-400 hover:text-gray-700 bg-gray-100 rounded-full p-1 transition"
        >
          <X size={20} />
        </button>

        <h3 className="text-xl font-bold text-gray-900 mb-6">編輯個人檔案</h3>

        <div className="flex flex-col gap-5">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">我想探索 (用逗號分隔)</label>
            <input 
              type="text"
              value={exploreTags}
              onChange={(e) => setExploreTags(e.target.value)}
              className="w-full border border-gray-300 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="例如: UI/UX, 產品管理, 前端開發"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">我能分享 (用逗號分隔)</label>
            <input 
              type="text"
              value={shareTags}
              onChange={(e) => setShareTags(e.target.value)}
              className="w-full border border-gray-300 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              placeholder="例如: React, 履歷健檢, 面試經驗"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">自我介紹</label>
            <textarea 
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              rows={4}
              className="w-full border border-gray-300 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent resize-none"
              placeholder="簡單介紹一下自己吧！"
            />
          </div>
        </div>

        <button
          onClick={handleSave}
          className="w-full bg-blue-600 text-white font-bold py-3 mt-8 rounded-xl shadow-sm hover:bg-blue-700 active:scale-95 transition"
        >
          儲存變更
        </button>
      </div>
    </div>
  );
}
