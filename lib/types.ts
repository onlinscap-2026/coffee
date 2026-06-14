export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  isSubscription?: boolean;
}

export interface QuizData {
  goal?: string;
  consumption?: string;
  energy?: string;
  struggle?: string;
  preference?: string;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  verified: boolean;
  avatar?: string;
  category: string;
}

export interface Message {
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}
