import { UserProfile } from "../types";

export const USER_KAI: UserProfile = {
  id: "u_001",
  name: "Kai",
  status: "某大學資管系 大三",
  exploreTags: ["#UIUX設計", "#科技業PM", "#ETF投資"],
  shareTags: ["#前端開發", "#專案管理工具", "#社團幹部經驗"],
  bio: "目前正在籌備長照相關的數位系統專案，負責技術與企劃，希望能認識設計背景的朋友交流介面體驗，或是向已經在科技業做 PM 的前輩請教！",
  avatarUrl: "https://i.pravatar.cc/300?img=11",
};

export const USER_JASON: UserProfile = {
  id: "u_002",
  name: "Jason Lin",
  status: "AJA Creative - UI Designer",
  exploreTags: ["#產品策略", "#海外求職", "#生成式AI應用"],
  shareTags: ["#Figma技巧", "#設計作品集", "#設計所推甄"],
  bio: "剛入職一年的菜鳥設計師，平時喜歡研究新科技，歡迎想踏入設計領域的同學找我聊聊，也希望能認識工程背景的朋友交流實務開發流程。",
  avatarUrl: "https://i.pravatar.cc/300?img=12",
};

export const MOCK_DECK: UserProfile[] = [
  USER_JASON,
  {
    id: "u_003",
    name: "Sarah Chen",
    status: "外商 FMCG - 行銷儲備幹部",
    exploreTags: ["#跨部門溝通", "#資料分析", "#B2B行銷"],
    shareTags: ["#履歷面試", "#FMCG生態", "#外商文化"],
    bio: "熱愛行銷與數據分析，協助多個品牌年輕化。歡迎對 FMCG 產業好奇的同儕來交流！",
    avatarUrl: "https://i.pravatar.cc/300?img=5",
  },
  {
    id: "u_004",
    name: "Leo Wang",
    status: "台大電機系 大四",
    exploreTags: ["#軟體工程", "#新創環境", "#區塊鏈"],
    shareTags: ["#演算法", "#後端架構", "#黑客松經驗"],
    bio: "預計明年出國讀 CS，平常喜歡參加 Hackathon，希望能認識對技術有熱忱的朋友，一起討論 Side Project。",
    avatarUrl: "https://i.pravatar.cc/300?img=8",
  },
  {
    id: "u_005",
    name: "Emily Hsu",
    status: "自由設計師 Freelancer",
    exploreTags: ["#接案經驗", "#個人品牌", "#Web3"],
    shareTags: ["#視覺設計", "#報價談判", "#自媒體經營"],
    bio: "接案邁入第三年，正在摸索從設計到產品經理的轉型，歡迎對自由工作者身分好奇的朋友來聊天~",
    avatarUrl: "https://i.pravatar.cc/300?img=9",
  }
];
