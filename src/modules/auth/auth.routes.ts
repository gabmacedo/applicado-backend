import type { FastifyInstance } from "fastify"
import {
  loginUserController,
  registerUserController,
  sendEmailOTPController,
  verifyEmailOTPController,
} from "./auth.controller.js"

export function authRoutes(app: FastifyInstance) {
  app.post("/register", registerUserController)
  app.post("/login", loginUserController)
  app.post("/send-otp", sendEmailOTPController)
  app.post("/verify-otp", verifyEmailOTPController)
}
