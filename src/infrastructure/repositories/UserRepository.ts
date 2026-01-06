import { User } from "../../domain/entities/User";
import { IUserRepository } from "../../domain/interfaces/IUserRepository";
import { prisma } from "../database/prisma";

export class UserRepository implements IUserRepository {
  async create(userData: Omit<User, "id" | "createdAt">): Promise<User> {
    const user = await prisma.user.create({
      data: userData,
    });

    return new User(
      user.id,
      user.email,
      user.name,
      user.googleId ?? "",
      user.createdAt
    );
  }

  async findByEmail(email: string): Promise<User | null> {
    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) return null;

    return new User(
      user.id,
      user.email,
      user.googleId ?? "",
      user.name,
      user.createdAt
    );
  }

  async findByGoogleId(googleId: string): Promise<User | null> {
    const user = await prisma.user.findUnique({
      where: { googleId },
    });

    if (!user) return null;

    return new User(
      user.id,
      user.email,
      user.googleId ?? "",
      user.name,
      user.createdAt
    );
  }

  async findById(id: string): Promise<User | null> {
    const user = await prisma.user.findUnique({
      where: { id },
    });

    if (!user) return null;

    return new User(
      user.id,
      user.email,
      user.googleId ?? "",
      user.name,
      user.createdAt
    );
  }
}
