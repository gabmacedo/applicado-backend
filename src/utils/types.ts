export type RegisterUserRequest = {
  firstName: string
  lastName: string
  email: string
  password: string
}

export type LoginUserRequest = {
  email: string
  password: string
}

export type User = {
  id: string
  firstName: string
  lastName: string
  email: string
  hashedPassword: string
  createdAt: Date
  updatedAt: Date
}
