"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  useEffect(() => {
    // If already authenticated, redirect to explore
    const isAuth = localStorage.getItem("isAuthenticated");
    if (isAuth === "true") {
      router.push("/explore");
    }
  }, [router]);

  const handleDemoLogin = () => {
    localStorage.setItem("isAuthenticated", "true");
    router.push("/explore");
  };

  return (
    <div className="flex flex-col items-center justify-center h-full p-6 text-center">
      <div className="w-24 h-24 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-6 text-4xl shadow-sm">
        ☕️
      </div>
      <h1 className="text-2xl font-bold mb-2 text-gray-900">Let's Have a Coffee</h1>
      <p className="text-gray-500 mb-10">連結大學生與青年工作者的職涯與專業交流平台</p>

      <button
        onClick={handleDemoLogin}
        className="w-full bg-blue-600 text-white font-semibold py-3 rounded-full shadow-md hover:bg-blue-700 transition active:scale-95"
      >
        Demo 登入 (MVP預覽)
      </button>

      <div className="mt-6 text-xs text-gray-400">
        此為 Prototype 展示版本，不包含真實資料庫認證。
      </div>
    </div>
  );
}
