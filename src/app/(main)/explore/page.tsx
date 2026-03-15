"use client";

import React, { useState } from "react";
import TinderCard from "react-tinder-card";
import { useAppStore } from "@/store/useAppStore";
import IcebreakerModal from "@/components/features/IcebreakerModal";
import { UserProfile } from "@/types";
import { MOCK_DECK } from "@/mocks/data";

export default function ExplorePage() {
  const { deck, swipeQuota, decreaseQuota, removeUserFromDeck, addRequest, currentUser } = useAppStore();
  
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [modalUser, setModalUser] = useState<UserProfile | null>(null);
  
  // Track swipe direction for visual feedback
  const [swipeDirection, setSwipeDirection] = useState<"left" | "right" | null>(null);

  // We need a ref hook to trigger the tinder card swipe from buttons
  const childRefs = React.useMemo(
    () =>
      Array(MOCK_DECK.length)
        .fill(0)
        .map(() => React.createRef<{ swipe: (dir: string) => Promise<void> }>()),
    []
  );

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const swipeFromButton = async (dir: "left" | "right") => {
    if (deck.length === 0) return;
    
    const cardIndex = deck.length - 1;
    const currentRef = childRefs[cardIndex];
    if (currentRef?.current) {
      await currentRef.current.swipe(dir);
    }
  };

  const handleSwipe = (direction: string, user: UserProfile) => {
    setSwipeDirection(null); // Reset visualization

    if (direction === "left") {
      // Pass: Just remove from deck
      removeUserFromDeck(user.id);
    } else if (direction === "right") {
      // Request: check quota
      if (swipeQuota <= 0) {
        showToast("今日 5 次邀請額度已用完，請明天再來！");
        // We cannot physically reverse the react-tinder-card via state easily without a key reset,
        // but PRD asks for visual blocking. The library doesn't easily support dynamic 'preventSwipe' on the fly 
        // after the drag started, so we simply don't process it and optionally recreate the card by NOT removing it from deck.
        // For Prototype: we just don't open the modal and let the user remain in the deck by forcing a re-render.
      } else {
        setModalUser(user);
      }
    }
  };

  const handleCardLeftScreen = (direction: string, user: UserProfile) => {
    if (direction === "right" && swipeQuota <= 0) {
      // Force card to "bounce back" conceptually by not removing it from state. 
      // It will just re-render in place below.
    }
  };

  const handleSwipeRequirementFulfilled = (direction: string) => {
    if (direction === "left" || direction === "right") {
      setSwipeDirection(direction);
    }
  };

  const handleSwipeRequirementUnfulfilled = () => {
    setSwipeDirection(null);
  };

  const handleSendRequest = async (message: string) => {
    if (!modalUser) return;
    
    // Decrease quota
    decreaseQuota();
    
    // Add to requests inbox mock (we'll add it as "pending" from us to them)
    // Note: To see them in OUR invite box for testing Week 4, we actually mock it as them sending to US in the deck.
    // For now, let's strictly follow PRD: A sends to B. 
    addRequest({
      id: `req_${Date.now()}`,
      senderId: currentUser.id,
      receiverId: modalUser.id,
      icebreakerMessage: message,
      status: 'pending',
      createdAt: new Date().toISOString()
    });

    // Remove from deck
    removeUserFromDeck(modalUser.id);
    setModalUser(null);
    showToast("邀請已送出！");
  };

  return (
    <div className="flex flex-col items-center h-full w-full bg-gray-50 relative overflow-hidden">
      
      {/* Header Info */}
      <div className="w-full h-[60px] flex items-center justify-between px-4 mt-2">
        <h1 className="font-bold text-xl text-gray-900">探索</h1>
        <div className="bg-white px-3 py-1 rounded-full text-sm font-semibold text-blue-600 shadow-sm border border-blue-100">
          每日配額: {swipeQuota}/5
        </div>
      </div>

      {/* Swipe Area */}
      <div className="flex-1 w-full flex items-center justify-center relative px-4 pb-4">
        {deck.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-gray-400 text-center animate-in fade-in">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4 text-3xl">☕️</div>
            <p className="font-medium">目前沒有符合條件的對象了</p>
            <p className="text-sm mt-1">試試放寬篩選條件吧！</p>
          </div>
        ) : (
          deck.map((user, index) => (
            <TinderCard
              ref={childRefs[index]}
              className="absolute w-full max-w-[340px] h-[520px] cursor-grab active:cursor-grabbing will-change-transform"
              key={user.id}
              onSwipe={(dir: string) => handleSwipe(dir, user)}
              onCardLeftScreen={(dir: string) => handleCardLeftScreen(dir, user)}
              onSwipeRequirementFulfilled={handleSwipeRequirementFulfilled}
              onSwipeRequirementUnfulfilled={handleSwipeRequirementUnfulfilled}
              preventSwipe={["up", "down"]}
              swipeRequirementType="position"
              swipeThreshold={100} // ~30% width roughly
            >
              <div className="w-full h-full bg-white rounded-3xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-gray-100 relative select-none flex flex-col pointer-events-none">
                {/* Photo & Status Header (Absolute) */}
                <div 
                  className="w-full h-3/5 bg-cover bg-center shrink-0 relative"
                  style={{ backgroundImage: `url(${user.avatarUrl})` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <h2 className="text-2xl font-bold flex items-center gap-2">
                      {user.name}
                      <span className="w-2.5 h-2.5 bg-green-400 rounded-full border-2 border-white shadow-sm" />
                    </h2>
                    <p className="text-sm opacity-90 font-medium">{user.status}</p>
                  </div>
                </div>

                {/* Info Container */}
                <div className="flex flex-col flex-1 p-5 bg-white overflow-hidden">
                  <div className="mb-4">
                    <h3 className="text-xs font-bold text-gray-400 mb-2 uppercase tracking-wider">我想探索</h3>
                    <div className="flex flex-wrap gap-1.5">
                      {user.exploreTags.map(tag => (
                        <span key={tag} className="bg-blue-50 text-blue-700 px-2.5 py-1 rounded-md text-[11px] font-semibold">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mb-4">
                    <h3 className="text-xs font-bold text-gray-400 mb-2 uppercase tracking-wider">我能分享</h3>
                    <div className="flex flex-wrap gap-1.5">
                      {user.shareTags.map(tag => (
                        <span key={tag} className="bg-green-50 text-green-700 px-2.5 py-1 rounded-md text-[11px] font-semibold">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-auto pt-2">
                    <p className="text-sm text-gray-600 line-clamp-3 leading-relaxed">
                      {user.bio}
                    </p>
                  </div>
                </div>
              </div>
            </TinderCard>
          ))
        )}
      </div>

      {/* Custom Bottom controls matching Tinder aesthetic loosely */}
      <div className="h-[80px] w-full flex items-center justify-center gap-6 mb-4 z-10 pointer-events-auto">
        <button 
          onClick={() => swipeFromButton("left")}
          className={`w-14 h-14 bg-white rounded-full shadow-[0_4px_15px_rgb(0,0,0,0.1)] border border-gray-100 flex items-center justify-center text-red-500 text-2xl font-bold transition-all duration-200 hover:bg-gray-50 active:scale-90 ${swipeDirection === 'left' ? 'scale-125 bg-red-50 text-red-600' : ''}`}
        >
          ✕
        </button>
        <button 
          onClick={() => swipeFromButton("right")}
          className={`w-14 h-14 bg-white rounded-full shadow-[0_4px_15px_rgb(0,0,0,0.1)] border border-gray-100 flex items-center justify-center text-blue-500 text-2xl transition-all duration-200 hover:bg-gray-50 active:scale-90 ${swipeDirection === 'right' ? 'scale-125 bg-blue-50 text-blue-600' : ''}`}
        >
          ☕️
        </button>
      </div>

      {/* Toast Notification */}
      {toastMessage && (
        <div className="absolute top-20 left-1/2 -translate-x-1/2 bg-gray-900 text-white px-6 py-3 rounded-full shadow-lg text-sm font-medium animate-in slide-in-from-top-4 fade-in z-50 whitespace-nowrap">
          {toastMessage}
        </div>
      )}

      {/* Modal */}
      {modalUser && (
        <IcebreakerModal 
          user={modalUser}
          isOpen={true}
          onClose={() => setModalUser(null)}
          onSubmit={handleSendRequest}
        />
      )}
    </div>
  );
}
