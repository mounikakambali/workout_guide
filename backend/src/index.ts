import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.routes';
import { users } from './models/user.model';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/', (req: Request, res: Response) => {
    res.send('Smart Fitness Login Backend is running');
});

// Debug route to inspect in-memory users (remove in production)
app.get('/debug/users', (req: Request, res: Response) => {
    res.json(users.map(u => ({ id: u.id, name: u.name, email: u.email, role: u.role })));
});

app.use('/auth', authRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
