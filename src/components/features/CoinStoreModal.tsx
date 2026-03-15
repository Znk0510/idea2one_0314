"use client";

import React, { useState } from "react";
import { useAppStore } from "@/store/useAppStore";
import { X, Ticket } from "lucide-react";

interface CoinStoreModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CoinStoreModal({ isOpen, onClose }: CoinStoreModalProps) {
  const { coins, setCoins } = useAppStore();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const handlePurchase = async (cost: number) => {
    if (coins < cost) {
      setErrorMsg("餘額不足，請多與他人交流獲取點數！");
      return;
    }

    setIsSubmitting(true);
    setErrorMsg(null);
    setSuccessMsg(null);

    // Mock Atomic Operation (50% fail to simulate DB lack of inventory / high concurrency issue)
    try {
      await new Promise(resolve => setTimeout(resolve, 800)); // Network delay

      const isSuccess = Math.random() > 0.5;
      
      if (isSuccess) {
        setCoins(coins - cost);
        setSuccessMsg("兌換成功！已將對應商品送至您的信箱或票匣。");
      } else {
        throw new Error("商品剛剛被搶空了");
      }
    } catch (err: any) {
      setErrorMsg(err.message || "交易失敗");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center bg-black/50 p-4 sm:items-center">
      <div className="bg-white rounded-t-3xl sm:rounded-3xl w-full max-w-[380px] p-6 shadow-2xl relative animate-in slide-in-from-bottom-10 sm:zoom-in-95 duration-200">
        
        <button 
          onClick={onClose}
          disabled={isSubmitting}
          className="absolute right-5 top-5 text-gray-400 hover:text-gray-700 bg-gray-100 rounded-full p-1 transition disabled:opacity-50"
        >
          <X size={20} />
        </button>

        <h3 className="text-xl font-bold text-gray-900 mb-2">點數商城</h3>
        <p className="text-sm text-gray-500 mb-6 font-medium">目前擁有：<span className="text-yellow-600 font-bold">{coins} 點</span></p>

        <div className="flex flex-col gap-4 mb-6">
          {/* Item 1: Career Consultation */}
          <div className="border-2 border-yellow-100 bg-gradient-to-br from-yellow-50 to-white rounded-2xl p-5 shadow-sm">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 bg-yellow-100 text-yellow-600 rounded-xl flex items-center justify-center shrink-0">
                <Ticket size={28} />
              </div>
              <div>
                <h4 className="font-bold text-gray-900">職涯諮詢快速通關票</h4>
                <p className="text-xs text-gray-500 mt-1">直接 Match 企業導師，無須排隊</p>
              </div>
            </div>
            
            <div className="flex items-center justify-between border-t border-yellow-100 pt-4 mt-2">
              <span className="font-black text-lg text-yellow-600">300 點</span>
              <button
                onClick={() => handlePurchase(300)}
                disabled={isSubmitting || !!successMsg}
                className="bg-yellow-500 text-white font-bold py-2 px-6 rounded-full shadow-sm hover:bg-yellow-600 active:scale-95 transition disabled:opacity-50 disabled:bg-gray-300 disabled:active:scale-100 flex items-center justify-center min-w-[100px]"
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                ) : (
                  "兌換"
                )}
              </button>
            </div>
          </div>

          {/* Item 2: Starbucks Coffee */}
          <div className="border-2 border-green-100 bg-gradient-to-br from-green-50 to-white rounded-2xl p-5 shadow-sm">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 bg-green-100 text-green-600 rounded-xl flex items-center justify-center shrink-0">
                <span className="text-2xl">☕</span>
              </div>
              <div>
                <h4 className="font-bold text-gray-900">星巴克 150 元實體兌換券</h4>
                <p className="text-xs text-gray-500 mt-1">喝杯咖啡沉澱一下，或者請前輩喝一杯！</p>
              </div>
            </div>
            
            <div className="flex items-center justify-between border-t border-green-100 pt-4 mt-2">
              <span className="font-black text-lg text-green-600">500 點</span>
              <button
                onClick={() => handlePurchase(500)}
                disabled={isSubmitting || !!successMsg}
                className="bg-green-500 text-white font-bold py-2 px-6 rounded-full shadow-sm hover:bg-green-600 active:scale-95 transition disabled:opacity-50 disabled:bg-gray-300 disabled:active:scale-100 flex items-center justify-center min-w-[100px]"
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                ) : (
                  "兌換"
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Feedback Messages */}
        {errorMsg && (
          <div className="bg-red-50 text-red-600 p-3 rounded-xl text-sm font-medium flex items-center gap-2 mb-2 animate-in fade-in">
            <span>⚠️</span> {errorMsg}
          </div>
        )}
        
        {successMsg && (
          <div className="bg-green-50 text-green-600 p-3 rounded-xl text-sm font-medium flex items-center gap-2 mb-2 animate-in fade-in">
            <span>✅</span> {successMsg}
          </div>
        )}

      </div>
    </div>
  );
}
