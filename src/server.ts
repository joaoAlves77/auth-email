import express, { ErrorRequestHandler, Request, Response,urlencoded } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import path from 'path';
import router from './routes/api';

const server = express();

server.use(helmet());
server.use(cors());
server.use(express.static(path.join(__dirname, '../public')));
server.use(urlencoded({ extended: true }));

server.get('/ping', (req: Request, res: Response) => res.json({ pong: true }));

server.use(router);

server.use((req: Request, res: Response) => {
    res.status(404);
    res.json({ error: 'Endpoint não encontrado.' });
});

const errorHandler: ErrorRequestHandler = (err, req, res, next) => {
  res.status(400);
  console.log(err);
  res.json({ error: 'Ocorreu algum erro.' });
};
server.use(errorHandler);

const port = process.env.PORT || 3000;
server.listen(port, () => {
    console.log(`🚀 Servidor rodando em http://localhost:${port}`);
})