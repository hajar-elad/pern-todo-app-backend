import 'dotenv/config';
import express from 'express';
import cookieParser from 'cookie-parser';
import authRouter from './routes/authRoutes.js';
import todosRouter from './routes/todosRoutes.js';
import { authMiddleware } from './authMiddleware.js';
import sql from './db.js';

const app = express();
const PORT = 3000;


app.use(express.json());
app.use(cookieParser());

app.use('/api/auth',authRouter);
app.use('/api/todos',authMiddleware,todosRouter);

app.listen(PORT, () => {
    console.log(`listening on port ${PORT}`);
})