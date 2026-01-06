import { Router } from "express";
import { AuthController } from "../controllers/AuthController";

import passport from "../../infrastructure/external/GoogleAuthStrategy";

const authRouter = Router();
const authController = new AuthController();

authRouter.get(
  "/google",
  passport.authenticate("google", {
    scope: ["profile", "email"],
    session: false,
  })
);

authRouter.get(
  "/google/callback",
  passport.authenticate("google", {
    session: false,
    failureRedirect: "/login",
    scope: ["profile", "email"]
  }),
  authController.googleCallback.bind(authController) //? idk
);

export default authRouter;