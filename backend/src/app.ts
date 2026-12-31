import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { errorHandler } from './middlewares/error.middleware';
import chatRouter from './routes/chat.routes';
import authRouter from './routes/auth.routes';

const app = express();
app.use(helmet());
app.use(
  cors({
    origin: process.env.CLIENT_URL,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);
app.use(express.json());

app.use('/api', chatRouter);
app.use('/api/auth', authRouter);
app.use(errorHandler);

export default app;
