"use client";

import React, { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { Coffee, Search, Inbox, MessageSquare, User } from "lucide-react";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    // Simple Route Protection for MVP
    const isAuth = localStorage.getItem("isAuthenticated");
    if (isAuth !== "true") {
      router.push("/login");
    }
  }, [router]);

  if (!isClient) {
    return null; // Return nothing on server to prevent hydration errors for localStorage check
  }

  const navItems = [
    { label: "探索", href: "/explore", icon: <Search size={24} /> },
    { label: "邀請", href: "/requests", icon: <Inbox size={24} /> },
    { label: "聊天", href: "/messages", icon: <MessageSquare size={24} /> },
    { label: "個人", href: "/profile", icon: <User size={24} /> },
  ];

  // Do not show bottom nav in dedicated chat room page
  const isChatRoom = pathname.startsWith("/messages/") && pathname.length > "/messages/".length;

  return (
    <div className="flex flex-col h-[100dvh] w-full relative">
      <div className="flex-1 overflow-y-auto w-full relative">
        {children}
      </div>

      {!isChatRoom && (
        <nav className="h-[60px] bg-white border-t flex items-center justify-around w-full pb-safe shrink-0 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] z-50">
          {navItems.map((item) => {
            const isActive = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex flex-col items-center justify-center w-full h-full gap-1 ${
                  isActive ? "text-blue-600" : "text-gray-400 hover:text-gray-600"
                }`}
              >
                {item.icon}
                <span className="text-[10px] font-medium">{item.label}</span>
              </Link>
            )
          })}
        </nav>
      )}
    </div>
  );
}
