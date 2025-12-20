// Contact form types
export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  company?: string;
  message: string;
}

// API response types
export interface ApiResponse {
  message: string;
  success?: boolean;
}

// Navigation link type
export interface NavLink {
  name: string;
  href: string;
}

// Blog post type
export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  image: string;
  slug: string;
}

// Stat item type
export interface StatItem {
  value: string;
  label: string;
}
