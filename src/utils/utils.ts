import { hash, compare } from "bcrypt-ts"

export async function hashPassword(password: string): Promise<string> {
  return await hash(password, 12)
}

export async function comparePasswords(
  password: string,
  hashedPassword: string,
): Promise<boolean> {
  return await compare(password, hashedPassword)
}

export async function hashOTPCode(code: string): Promise<string> {
  return await hash(code, 12)
}

export async function compareOTPCode(
  code: string,
  hashedCode: string,
): Promise<boolean> {
  return await compare(code, hashedCode)
}
