import { Router } from "express";
import authRouter from "./authRoutes";

const routes = Router()

routes.use('/auth', authRouter)

export default routes 