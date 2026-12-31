import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { errorHandler } from './middlewares/error.middleware';
import chatRouter from './routes/chat.routes';

const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json());

app.use('/api', chatRouter);

app.use(errorHandler);

export default app;
