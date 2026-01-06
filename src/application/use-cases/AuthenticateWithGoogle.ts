import { User } from "../../domain/entities/User";
import { IUserRepository } from "../../domain/interfaces/IUserRepository";

export interface GoogleProfile {
  id: string;
  email: string;
  name: string;
}

export class AuthenticateWithGoogle {
  constructor(private userRepository: IUserRepository) {}

  async execute(profile: GoogleProfile): Promise<User> {
    // u check

    let user = await this.userRepository.findByGoogleId(profile.id);

    if (!user) {
      // email check
      user = await this.userRepository.findByEmail(profile.email);

      if (!user) {
        user = await this.userRepository.create({
          email: profile.email,
          name: profile.name,
          googleId: profile.id,
        });
      }
    }

    return user;
  }
}
