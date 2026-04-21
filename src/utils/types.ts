import type {
  OrganizacaoCandidaturas,
  QuantidadeAplicacoes,
  TipoVaga,
} from "../../generated/prisma/enums.js"

export type RegisterUserRequest = {
  firstName: string
  lastName: string
  email: string
  password: string
  tipoVaga: TipoVaga
  quantidadeAplicacoes: QuantidadeAplicacoes
  organizacaoCandidaturas: OrganizacaoCandidaturas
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
