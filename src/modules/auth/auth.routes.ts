import type { FastifyInstance } from "fastify"
import {
  loginUserController,
  registerUserController,
} from "./auth.controller.js"

export function authRoutes(app: FastifyInstance) {
  app.post("/register", registerUserController)
  app.post("/login", loginUserController)
}
