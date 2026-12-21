import copy from "@/content/insights.json";
export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  modified?: string;
  imageAlt?: string;
  excerpt: string;
  body: string;
  author: string;
  category: string;
  readTime: string;
  image?: string;
}


export const blogPosts: BlogPost[] = copy.blogPosts;

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}
