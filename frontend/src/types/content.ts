export interface User {
  _id: string;
  email: string;
  name?: string;
  picture?: string;
  role: "admin" | "user";
}

export interface Profile {
  _id?: string;
  headline?: string;
  bio?: string;
  avatarUrl?: string;
  location?: string;
  resumeUrl?: string;
  tags?: string[];
}

export interface Skill {
  _id: string;
  name: string;
  level?: string;
  description?: string;
  icon?: string;
  order?: number;
}

export interface Section {
  _id: string;
  title: string;
  slug: string;
  content?: string;
  imageUrl?: string;
  order?: number;
}

export interface BlogPost {
  _id: string;
  title: string;
  slug: string;
  excerpt?: string;
  content: string;
  tags?: string[];
  published: boolean;
  createdAt?: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}
