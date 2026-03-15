"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAppStore } from "@/store/useAppStore";
import CoinStoreModal from "@/components/features/CoinStoreModal";
import EditProfileModal from "@/components/features/EditProfileModal";
import { UserProfile } from "@/types";

export default function ProfilePage() {
  const router = useRouter();
  const { currentUser, updateCurrentUser, coins } = useAppStore();
  const [mounted, setMounted] = useState(false);
  const [isStoreOpen, setIsStoreOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    router.replace("/login");
  };

  const handleSaveProfile = (updates: Partial<UserProfile>) => {
    updateCurrentUser(updates);
  };

  if (!mounted) return null; // Avoid hydration mismatch for store values

  return (
    <div className="flex flex-col px-4 py-6 pb-24 relative overflow-y-auto w-full h-full">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold">個人頁面</h1>
        <div className="flex gap-2">
          <button 
            onClick={() => setIsEditOpen(true)}
            className="text-sm font-bold text-blue-600 hover:text-blue-700 bg-blue-50 px-4 py-1.5 rounded-md"
          >
            編輯
          </button>
          <button 
            onClick={handleLogout}
            className="text-sm font-medium text-red-500 hover:text-red-700 bg-red-50 px-3 py-1.5 rounded-md"
          >
            登出
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border p-6 mb-6 flex items-center gap-4">
        <div 
          className="w-16 h-16 rounded-full bg-cover bg-center border-2 border-gray-100 shrink-0"
          style={{ backgroundImage: `url(${currentUser.avatarUrl})` }}
        />
        <div className="flex-1 overflow-hidden">
          <h2 className="text-xl font-bold text-gray-900 leading-tight">{currentUser.name}</h2>
          <p className="text-sm text-gray-500 leading-snug mt-1">{currentUser.status}</p>
        </div>
      </div>

      <div className="bg-gradient-to-tr from-yellow-50 to-orange-50 border border-yellow-200 rounded-2xl p-6 mb-6 shadow-sm relative overflow-hidden">
        {/* Decorator */}
        <div className="absolute -right-6 -bottom-6 text-yellow-500/10 text-9xl pointer-events-none selec-none">
          🪙
        </div>
        
        <div className="flex justify-between items-center relative z-10">
          <div>
            <h3 className="font-bold text-yellow-800 flex items-center gap-2">
              <span>🪙</span> Swipe Coins 餘額
            </h3>
            <p className="text-3xl font-black text-yellow-600 mt-2">{coins}</p>
          </div>
          <button 
            onClick={() => setIsStoreOpen(true)}
            className="bg-yellow-500 text-white font-bold py-2.5 px-4 rounded-full shadow-sm hover:bg-yellow-600 active:scale-95 transition flex items-center gap-1 text-sm"
          >
            前往商城
          </button>
        </div>
      </div>

      <div className="mb-6">
        <h3 className="font-semibold text-gray-900 mb-3 ml-1">我想探索</h3>
        <div className="flex flex-wrap gap-2">
          {currentUser.exploreTags.map(tag => (
            <span key={tag} className="bg-blue-50 text-blue-700 px-3 py-1.5 rounded-full text-sm font-medium border border-blue-100">
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="mb-6">
        <h3 className="font-semibold text-gray-900 mb-3 ml-1">我能分享</h3>
        <div className="flex flex-wrap gap-2">
          {currentUser.shareTags.map(tag => (
            <span key={tag} className="bg-green-50 text-green-700 px-3 py-1.5 rounded-full text-sm font-medium border border-green-100">
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-semibold text-gray-900 mb-2 ml-1">自我介紹</h3>
        <p className="text-gray-600 text-sm leading-relaxed bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
          {currentUser.bio}
        </p>
      </div>

      <CoinStoreModal 
        isOpen={isStoreOpen}
        onClose={() => setIsStoreOpen(false)}
      />

      <EditProfileModal
        isOpen={isEditOpen}
        onClose={() => setIsEditOpen(false)}
        user={currentUser}
        onSave={handleSaveProfile}
      />
    </div>
  );
}
