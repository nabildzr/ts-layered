export class Post {
  constructor(
    public readonly id: string,
    public readonly title: string,
    public readonly slug: string,
    public readonly content: string,
    public readonly authorId: string,
    public readonly categoryId: string | null,
    public readonly excerpt: string | null,
    public readonly createdAt?: Date,
    public readonly updatedAt?: Date
  ) {}
}
