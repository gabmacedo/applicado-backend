import { sendEmailOTP } from "../../lib/mailer.js"
import { saveOTPCode, verifyOTPCode } from "../../lib/otp.js"
import { prisma } from "../../lib/prisma.js"
import {
  OrganizacaoCandidaturas,
  QuantidadeAplicacoes,
  TipoVaga,
} from "../../../generated/prisma/enums.js"
import type { User } from "../../utils/types.js"
import { hashPassword, comparePasswords } from "../../utils/utils.js"

async function findUserByEmail(email: string) {
  return await prisma.user.findUnique({ where: { email } })
}

export async function registerUserService(
  firstName: string,
  lastName: string,
  email: string,
  password: string,
  tipoVaga: TipoVaga,
  quantidadeAplicacoes: QuantidadeAplicacoes,
  organizacaoCandidaturas: OrganizacaoCandidaturas,
): Promise<User> {
  try {
    const emailAlreadyExists = await findUserByEmail(email)
    if (emailAlreadyExists) throw new Error("E-mail já utilizado.")

    const hashedPassword = await hashPassword(password)

    const createdUser = await prisma.$transaction(async (prisma) => {
      const user = await prisma.user.create({
        data: {
          firstName,
          lastName,
          email,
          hashedPassword,
        },
      })

      await prisma.userResearchForm.create({
        data: {
          tipoVaga,
          quantidadeAplicacoes,
          organizacaoCandidaturas,
          userId: user.id,
        },
      })

      return { user }
    })

    return createdUser.user
  } catch (error) {
    throw new Error("Erro ao registrar usuário.")
  }
}

export async function loginUserService(
  email: string,
  password: string,
): Promise<User> {
  try {
    const user = await findUserByEmail(email)
    if (!user) throw new Error("E-mail ou senha incorretos.")

    const passwordMatch = await comparePasswords(password, user.hashedPassword)
    if (!passwordMatch) throw new Error("E-mail ou senha incorretos.")

    return user
  } catch (error) {
    throw new Error("Erro ao fazer login.")
  }
}

export async function sendEmailOTPService(email: string): Promise<void> {
  try {
    const user = await findUserByEmail(email)
    if (user) throw new Error("E-mail já registrado.")

    const code = await saveOTPCode(email)
    await sendEmailOTP(email, code)
  } catch (error) {
    throw new Error("Erro ao enviar código de verificação.")
  }
}

export async function verifyEmailOTPService(
  target: string, //email
  code: string,
): Promise<boolean> {
  try {
    return await verifyOTPCode(target, code)
  } catch (error) {
    throw new Error("Código de verificação inválido ou expirado.")
  }
}
