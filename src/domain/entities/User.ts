export class User {
  constructor(
    public readonly id: string,
    public readonly email: string,
    public readonly name: string,
    public readonly roleId?: string | null,
    public readonly googleId?: string,
    public readonly createdAt?: Date
  ) {}
}
