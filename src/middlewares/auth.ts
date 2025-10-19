import JWT from "jsonwebtoken";

export const Auth = {
  private: async (req: any, res: any, next: any) => {
    let sucess = false;

    // Fazer verificação de auth
    if(req.headers.authorization) {
     const [authType, token] = req.headers.authorization.split(" ");
     if(authType === 'Bearer') {
        try {
          JWT.verify(
            token,
            process.env.JWT_SECRET as string
          );

          sucess = true;
        } catch (err) {

        }
     }
    }

    if(sucess) {
      next();
    } else {
      res.status(401);
      res.json({ error: 'Não autorizado' });
    }
  }
}