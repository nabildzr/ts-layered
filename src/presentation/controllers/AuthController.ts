import { User } from "../../domain/entities/User";
import jwt from 'jsonwebtoken'

import { Request, Response } from 'express'
import { config } from "../../config/env";


export class AuthController {
  googleCallback(req: Request, res: Response) {
      const user = req.user as User

      // generate jwt token
      const token = jwt.sign(
        {
          userId: user.id,
          email: user.email
        },
        config.jwt.secret,
        { 
          expiresIn: '7d'
        }
      )

      res.send({
        success: true,
        token,
        user: {
          id: user.id,
          email: user.email,
          name: user.name
        }
      })
  }
}