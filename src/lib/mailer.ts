import nodemailer from "nodemailer"

const mailer = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_PASS,
  },
})

export async function sendEmailOTP(email: string, code: string) {
  await mailer.sendMail({
    from: `"Applicado" <${process.env.GMAIL_USER}>`,
    to: email,
    subject: "Seu código de verificação",
    html: `
      <div style="font-family: sans-serif; text-align: center; padding: 32px;">
        <h2>Código de verificação</h2>
        <p>Use o código abaixo para continuar:</p>
        <h1 style="letter-spacing: 8px; color: #2563eb; font-size: 48px;">${code}</h1>
        <p style="color: #999; font-size: 12px;">Expira em 10 minutos.</p>
      </div>
    `,
  })
}
