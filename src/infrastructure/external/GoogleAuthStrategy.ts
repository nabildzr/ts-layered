import passport from "passport";
import { AuthenticateWithGoogle } from "../../application/use-cases/AuthenticateWithGoogle";
import { UserRepository } from "../repositories/UserRepository";

import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import { config } from "../../config/env";

const userRepository = new UserRepository();
const authenticateWithGoogle = new AuthenticateWithGoogle(userRepository);

passport.use(
  new GoogleStrategy(
    {
      clientID: config.google.clientId,
      clientSecret: config.google.clientSecret,
      callbackURL: config.google.callbackUrl,
      scope: ["profile", "email"],
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        const user = await authenticateWithGoogle.execute({
          id: profile.id,
          email: profile.emails![0].value,
          name: profile.displayName,
        });

        done(null, user)
      } catch (error) {
        done(error as Error)
      }
    }
  )
);

export default passport