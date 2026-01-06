import { Category } from "../entities/Category";
import { Post } from "../entities/Post";

export interface CreatePostData {
  title: string;
  slug: string;
  content: string;
  excerpt?: string;
  authorId: string;
  published: boolean;
  categoryId?: string;
}

export interface UpdatePostData {
  title?: string;
  slug?: string;
  content?: string;
  excerpt?: string;
  published?: boolean;
  categoryId?: string;
}

export interface IPostRepository {
  create(data: CreatePostData): Promise<Post>;
  update(id: string, data: UpdatePostData): Promise<Post>;
  delete(id: string): Promise<void>;
  findById(id: string): Promise<Post | null>;
  findAll(filters?: {
    published?: boolean;
    authorId?: string;
  }): Promise<Array<Post> | null>;
  findBySlug(slug: string): Promise<Array<Post> | null>;
}
