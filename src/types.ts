export interface StaffMember {
  id: string;
  name: string;
  role: string;
  qualification: string;
  specialization: string;
  image: string;
  email: string;
}

export interface Program {
  id: string;
  title: string;
  level: "ND" | "HND";
  description: string;
  duration: string;
  skills: string[];
}

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  category: "News" | "Event" | "Announcement";
  excerpt: string;
  image: string;
}
