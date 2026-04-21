import "dotenv/config"
import fastify from "fastify"
import fjwt from "@fastify/jwt"
import cookie from "@fastify/cookie"
import type { FastifyInstance } from "fastify"
import { authRoutes } from "./modules/auth/auth.routes.js"
import { authenticate } from "./middleware/authenticate.js"
import fastifyCors from "@fastify/cors"

const app: FastifyInstance = fastify({
  logger: true,
})

app.register(fastifyCors, {
  origin: "*",
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
})

app.decorate("authenticate", authenticate)
app.register(cookie, { secret: process.env.JWT_SECRET! })
app.register(fjwt, {
  secret: process.env.JWT_SECRET!,
  cookie: { cookieName: "token", signed: false },
})

app.register(authRoutes, { prefix: "api/auth" })

app.listen({ port: Number(process.env.PORT) || 3000 }, (err, address) => {
  if (err) {
    app.log.error(err)
    process.exit(1)
  }
  app.log.info(`Server listening at ${address}`)
})
