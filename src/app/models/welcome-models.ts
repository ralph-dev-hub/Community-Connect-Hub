export interface CarouselSlide {
  image: string;
  title: string;
  subtitle: string;
  badge: string;
  primaryBtnText?: string;
  primaryBtnLink?: string;
  primaryBtnAction?: string;
  secondaryBtnText?: string;
  secondaryBtnLink?: string;
  secondaryBtnAction?: string;
}

export interface BusinessArea {
  icon: string;
  title: string;
  description: string;
  tags: string[];
}

export interface ChatMessage {
  sender: 'bot' | 'user';
  text: string;
  time: string;
  options?: { label: string; action: string }[];
}
