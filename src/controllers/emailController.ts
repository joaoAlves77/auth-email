import { Request, Response } from "express";
import nodemailer from "nodemailer";

export const contato = async (req: Request, res: Response) => {
    // passo 1: criar o transporte
    let transport = nodemailer.createTransport({
      host: "sandbox.smtp.mailtrap.io",
      port: 2525,
      auth: {
        user: "3e5f2746bf170a",
        pass: "****18d3"
      }
  });

  // passo 2: configurar o mensagem
  // passo 3: enviar a mensagem

  res.json({ pong: true})
}