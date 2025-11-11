// types/Post.ts
export type Post = {
  _id: string;
  title: string;
  slug: string;
  publishedAt: string;
  authorName: string;
  // Include Rich Text and Image types for future use
  mainImage?: any;
  body?: any;
};
