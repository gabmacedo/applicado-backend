import { sendEmailOTP } from "../../lib/mailer.js"
import { saveOTPCode, verifyOTPCode } from "../../lib/otp.js"
import { prisma } from "../../lib/prisma.js"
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
) {
  const emailAlreadyExists = await findUserByEmail(email)
  if (emailAlreadyExists) throw new Error("E-mail já utilizado.")

  const hashedPassword = await hashPassword(password)

  return await prisma.user.create({
    data: {
      firstName,
      lastName,
      email,
      hashedPassword,
    },
  })
}

export async function loginUserService(
  email: string,
  password: string,
): Promise<User> {
  const user = await findUserByEmail(email)
  if (!user) throw new Error("E-mail ou senha incorretos.")

  const passwordMatch = await comparePasswords(password, user.hashedPassword)
  if (!passwordMatch) throw new Error("E-mail ou senha incorretos.")

  return user
}

export async function sendEmailOTPService(email: string): Promise<void> {
  const code = await saveOTPCode(email)
  await sendEmailOTP(email, code)
}

export async function verifyEmailOTPService(
  target: string, //email
  code: string,
): Promise<void> {
  await verifyOTPCode(target, code)
}
