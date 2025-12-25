import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { User, users, findUserByEmail, createUser } from '../models/user.model';


const JWT_SECRET = process.env.JWT_SECRET || 'your_super_secret_key_change_this';

export const register = async (req: Request, res: Response): Promise<void> => {
    try {
    const { name, email, password, confirmPassword } = req.body;
    console.log('[REGISTER] incoming:', { email });

        if (!name || !email || !password || !confirmPassword) {
            res.status(400).json({ message: 'All fields are required' });
            return;
        }

        if (password !== confirmPassword) {
            res.status(400).json({ message: 'Passwords do not match' });
            return;
        }

        const existingUser = findUserByEmail(email);
        if (existingUser) {
            res.status(400).json({ message: 'User already exists' });
            return;
        }

        const newUser: User = {
            id: Date.now().toString(),
            name,
            email,
            password,
            role: 'user'
        };

        createUser(newUser);
        console.log('[REGISTER] created user:', { id: newUser.id, email: newUser.email, role: newUser.role });

        res.status(201).json({ message: 'User registered successfully' });
    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;
    console.log('[LOGIN] attempt for:', { email });

    const user = findUserByEmail(email);
    if (!user) {
      console.log('[LOGIN] user not found for:', { email });
      res.status(401).json({ message: 'Invalid credentials' });
      return;
    }

    // ✅ PLAIN PASSWORD CHECK (IMPORTANT)
    if (user.password !== password) {
      console.log('[LOGIN] password mismatch for:', { email });
      res.status(401).json({ message: 'Invalid credentials' });
      return;
    }

    const token = jwt.sign(
      { userId: user.id, role: user.role },
      JWT_SECRET,
      { expiresIn: '1h' }
    );

    res.status(200).json({
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Internal server error' });
  }
};
