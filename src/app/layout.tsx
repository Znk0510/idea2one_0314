import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "CareerSwipe - Let's Have a Coffee",
  description: "連結大學生與青年工作者的職涯與專業交流平台",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-TW">
      <body className={`${inter.className} h-[100dvh] w-full flex flex-col items-center justify-center bg-gray-100 overflow-hidden`}>
        {/* Prototype UX constraint: Center the app and limit max-width for desktop */}
        <div className="w-full h-full max-w-[430px] bg-white shadow-xl relative overflow-hidden flex flex-col">
          {children}
        </div>
      </body>
    </html>
  );
}
