import { Request, Response, NextFunction } from "express";

export const Auth = {
  private: (req: any, res: any, next: any) => {
    let sucess = true;

    if(sucess) {
      next();
    } else {
      res.status(401);
      res.json({ error: 'Não autorizado' });
    }
  }
}