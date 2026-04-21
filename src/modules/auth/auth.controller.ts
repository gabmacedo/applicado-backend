import type { FastifyRequest, FastifyReply } from "fastify"
import type {
  LoginUserRequest,
  RegisterUserRequest,
} from "../../utils/types.js"
import {
  registerUserService,
  loginUserService,
  sendEmailOTPService,
  verifyEmailOTPService,
} from "./auth.service.js"

export async function registerUserController(
  request: FastifyRequest<{ Body: RegisterUserRequest }>,
  reply: FastifyReply,
) {
  try {
    const {
      firstName,
      lastName,
      email,
      password,
      tipoVaga,
      quantidadeAplicacoes,
      organizacaoCandidaturas,
    } = request.body

    if (
      !firstName ||
      !lastName ||
      !email ||
      !password ||
      !tipoVaga ||
      !quantidadeAplicacoes ||
      !organizacaoCandidaturas
    ) {
      return reply
        .status(400)
        .send({ error: "Todos os campos são obrigatórios." })
    }
    const user = await registerUserService(
      firstName,
      lastName,
      email,
      password,
      tipoVaga,
      quantidadeAplicacoes,
      organizacaoCandidaturas,
    )

    const token = await reply.jwtSign({ userId: user.id }, { expiresIn: "1h" })

    return reply
      .setCookie("token", token, {
        domain: "localhost",
        path: "/",
        secure: false,
        httpOnly: true,
        sameSite: "lax",
      })
      .code(201)
      .send({ message: "Usuário registrado com sucesso." })
  } catch (error) {
    return reply.status(500).send({ error: "Erro interno do servidor." })
  }
}

export async function loginUserController(
  request: FastifyRequest<{ Body: LoginUserRequest }>,
  reply: FastifyReply,
) {
  try {
    const { email, password } = request.body
    if (!email || !password) {
      return reply
        .status(400)
        .send({ error: "E-mail e senha são obrigatórios." })
    }
    const user = await loginUserService(email, password)

    const token = await reply.jwtSign({ userId: user.id }, { expiresIn: "1h" })

    return reply
      .setCookie("token", token, {
        domain: "localhost",
        path: "/",
        secure: false,
        httpOnly: true,
        sameSite: "lax",
      })
      .code(200)
      .send({ message: "Login bem-sucedido." })
  } catch (error) {
    if (error instanceof Error) {
      return reply.status(401).send({ error: error.message })
    }
    return reply.status(500).send({ error: "Erro interno do servidor." })
  }
}

export async function sendEmailOTPController(
  request: FastifyRequest<{ Body: { email: string } }>,
  reply: FastifyReply,
) {
  try {
    const { email } = request.body

    if (!email)
      return reply.status(400).send({ error: "E-mail é obrigatório." })

    await sendEmailOTPService(email)

    return reply
      .status(200)
      .send({ message: `Código de verificação enviado para ${email}` })
  } catch (error) {
    if (error instanceof Error) {
      return reply.status(400).send({ error: error.message })
    }
    return reply.status(500).send({ error: "Erro interno do servidor." })
  }
}

export async function verifyEmailOTPController(
  request: FastifyRequest<{ Body: { email: string; code: string } }>,
  reply: FastifyReply,
) {
  try {
    const { email, code } = request.body

    if (!email || !code) {
      return reply
        .status(400)
        .send({ error: "E-mail e código são obrigatórios." })
    }

    const isVerified = await verifyEmailOTPService(email, code)

    if (!isVerified) {
      return reply.status(400).send({ error: "Código inválido." })
    }

    return reply.status(200).send({ message: "Código verificado com sucesso." })
  } catch (error) {
    return reply.status(500).send({ error: "Erro interno do servidor." })
  }
}
