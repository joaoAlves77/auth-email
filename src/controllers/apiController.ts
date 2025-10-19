import { Request, Response } from "express";
import { User } from "../models/User";
import JWT from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

export const ping = (req: Request, res: Response) => {
  res.json({ pong: true });
}

export const register = async (req: Request, res: Response) => {
  if (req.body.email && req.body.password) {
    const { email, password } = req.body;

    const hasUser = await User.findOne({ where: { email } });
    if (!hasUser) {
      const newUser = await User.create({ email, password });

      const token = JWT.sign(
        { Id: newUser.id, email: newUser.email },
        process.env.JWT_SECRET as string,
        { expiresIn: '2h' }
      )

      return res.status(201).json({ id: newUser.id, token });
    }

    return res.status(400).json({ error: "E-mail já cadastrado" });
  }

  return res.status(400).json({ error: "E-mail e senha são obrigatórios" });
}

export const login = async (req: Request, res: Response) => {
  if(req.body.email && req.body.password) {
    let email: string = req.body.email;
    let password: string = req.body.password;

    let user = await User.findOne({ where: { email, password } });
    if(user) {
      const token = JWT.sign(
        { Id: user.id, email: user.email },
        process.env.JWT_SECRET as string,
        { expiresIn: '2h' }
      )
      
      return res.json({ status: true, token });
    }
  }

  return res.json({ status: false });
}

export const list = async (req: Request, res: Response) => {
  let users = await User.findAll();
  let list: string[] = [];

  for(let i in users) {
    list.push(users[i].email);
  }
  return res.json({ list });
}