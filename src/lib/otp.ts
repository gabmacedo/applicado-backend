import { prisma } from "../lib/prisma.js"
import { hashOTPCode, compareOTPCode } from "../utils/utils.js"

export function generateOTPCode(): string {
  return Math.floor(100000 + Math.random() * 900000).toString()
}

export async function saveOTPCode(target: string): Promise<string> {
  // invalidar otps anteriores
  await prisma.oTPCode.updateMany({
    where: { target, used: false },
    data: { used: true },
  })

  const code = generateOTPCode()
  const expiresAt = new Date(Date.now() + 10 * 60 * 1000) // expira em 10 minutos

  await prisma.oTPCode.create({
    data: {
      hashedCode: await hashOTPCode(code),
      target,
      expiresAt,
    },
  })

  return code
}

export async function verifyOTPCode(
  target: string,
  code: string,
): Promise<boolean> {
  const otpRecord = await prisma.oTPCode.findFirst({
    where: {
      target,
      used: false,
      expiresAt: { gt: new Date() },
    },
    orderBy: { createdAt: "desc" },
  })

  if (!otpRecord) throw new Error("Código inválido ou já utilizado.")

  const isValid = await compareOTPCode(code, otpRecord.hashedCode)
  if (!isValid) throw new Error("Código inválido.")

  await prisma.oTPCode.update({
    where: { id: otpRecord.id },
    data: { used: true },
  })

  return true
}
