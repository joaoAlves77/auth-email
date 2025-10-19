import { Request, Response } from "express";
import nodemailer from "nodemailer";

export const contato = async (req: Request, res: Response) => {
    // passo 1: criar o transporte
    let transport = nodemailer.createTransport({
      host: "sandbox.smtp.mailtrap.io",
      port: 2525,
      auth: {
        user: "3e5f2746bf170a",
        pass: "4303e427ed18d3"
      }
  });

  // passo 2: configurar o mensagem
  let message = {
    from: 'nao-responda@example.com',
    to: "suporte@kodak.com.br",
    replyTo: req.body.from,
    subject: req.body.subject,
    text: req.body.email,
    html: req.body.email
  };

  // passo 3: enviar a mensagem
  let info = await transport.sendMail(message);
  console.log("info", info);

  res.json({ sucess: true});
}