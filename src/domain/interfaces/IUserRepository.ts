import { User } from "../entities/User";

export interface IUserRepository {
  create(user: Omit<User, "id" | "createdAt">): Promise<User>;
  findByEmail(email: string): Promise<User | null>;
  findByGoogleId(googleId: string): Promise<User | null>;
  findById(id: string): Promise<User | null>;
}
