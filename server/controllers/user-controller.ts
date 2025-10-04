// server/controllers/user-controller.ts
import { Request, Response } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jwt-simple';
import { storage } from '../storage';
import { insertUserSchema } from '@shared/schema';
import { AuthRequest } from '../middleware/auth';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

export class UserController {
  // لاگین کاربر
  async login(req: Request, res: Response) {
    try {
      const { username, password } = req.body;

      if (!username || !password) {
        return res.status(400).json({ error: 'Username and password are required' });
      }

      const user = await storage.getUserByUsername(username);
      if (!user) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }

      const isValidPassword = await bcrypt.compare(password, user.password);
      if (!isValidPassword) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }

      // ایجاد توکن
      const token = jwt.encode(
        { 
          userId: user.id, 
          username: user.username,
          role: user.role 
        }, 
        JWT_SECRET
      );

      // حذف رمز عبور از پاسخ
      const { password: _, ...userWithoutPassword } = user;

      res.json({
        user: userWithoutPassword,
        token,
        expiresIn: '24h'
      });
    } catch (error) {
      console.error('Login error:', error);
      res.status(500).json({ error: 'Login failed' });
    }
  }

  // دریافت اطلاعات کاربر جاری
  async getCurrentUser(req: AuthRequest, res: Response) {
    try {
      const user = await storage.getUser(req.user.id);
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }

      const { password: _, ...userWithoutPassword } = user;
      res.json(userWithoutPassword);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch user' });
    }
  }

  // ایجاد کاربر جدید
  async createUser(req: AuthRequest, res: Response) {
    try {
      // فقط ادمین می‌تواند کاربر ایجاد کند
      if (req.user.role !== 'admin') {
        return res.status(403).json({ error: 'Insufficient permissions' });
      }

      const userData = insertUserSchema.parse(req.body);
      const user = await storage.createUser(userData);
      
      const { password: _, ...userWithoutPassword } = user;
      res.status(201).json(userWithoutPassword);
    } catch (error) {
      if (error instanceof Error) {
        return res.status(400).json({ error: error.message });
      }
      res.status(500).json({ error: 'Failed to create user' });
    }
  }

  // دریافت لیست کاربران
  async getUsers(req: AuthRequest, res: Response) {
    try {
      const { page = 1, limit = 10 } = req.query;
      const result = await storage.listUsers({ 
        page: Number(page), 
        limit: Number(limit) 
      });

      // حذف رمز عبور از لیست کاربران
      const usersWithoutPasswords = result.users.map(user => {
        const { password, ...userWithoutPassword } = user;
        return userWithoutPassword;
      });

      res.json({
        users: usersWithoutPasswords,
        total: result.total,
        page: Number(page),
        limit: Number(limit)
      });
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch users' });
    }
  }

  // به‌روزرسانی کاربر
  async updateUser(req: AuthRequest, res: Response) {
    try {
      const userId = req.params.id;
      
      // کاربران فقط می‌توانند اطلاعات خود را به‌روزرسانی کنند، مگر اینکه ادمین باشند
      if (req.user.role !== 'admin' && req.user.id !== userId) {
        return res.status(403).json({ error: 'Insufficient permissions' });
      }

      const updateData = req.body;
      
      // کاربران معمولی نمی‌توانند نقش خود را تغییر دهند
      if (req.user.role !== 'admin' && updateData.role) {
        delete updateData.role;
      }

      const updatedUser = await storage.updateUser(userId, updateData);
      const { password: _, ...userWithoutPassword } = updatedUser;
      
      res.json(userWithoutPassword);
    } catch (error) {
      res.status(500).json({ error: 'Failed to update user' });
    }
  }

  // حذف کاربر
  async deleteUser(req: AuthRequest, res: Response) {
    try {
      // فقط ادمین می‌تواند کاربر حذف کند
      if (req.user.role !== 'admin') {
        return res.status(403).json({ error: 'Insufficient permissions' });
      }

      const userId = req.params.id;
      
      // جلوگیری از حذف خود
      if (req.user.id === userId) {
        return res.status(400).json({ error: 'Cannot delete your own account' });
      }

      await storage.deleteUser(userId);
      res.json({ message: 'User deleted successfully' });
    } catch (error) {
      res.status(500).json({ error: 'Failed to delete user' });
    }
  }
}

export const userController = new UserController();