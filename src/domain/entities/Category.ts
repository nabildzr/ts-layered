import { Post } from "./Post";

export class Category {
  constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly slug: string,
    public readonly posts?: Array<Post> | null,

    public readonly createdAt?: Date,
    public readonly updatedAt?: Date
  ) {}
}
