import { Request, Response } from "express";
import { userService } from "../services/UserService";
import bcrypt from "bcryptjs";
import jwt from 'jsonwebtoken';
export class UserController {
  async login(req: Request, res: Response) {
  try {
    const { email, password } = req.body;

    if (!email || !password)
      return res.status(400).json({ success: false, message: "חובה להזין אימייל וסיסמה" });

    const user = await userService.getUserByEmail(email);
    if (!user)
      return res.status(401).json({ success: false, message: "אימייל או סיסמה שגויים" });

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid)
      return res.status(401).json({ success: false, message: "אימייל או סיסמה שגויים" });

    const token = jwt.sign(
      { id: user.id, role: user.role, email: user.email },
      process.env.JWT_SECRET as string,
      { expiresIn: "1d" }
    );

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production", // רק בפרודקשן
      sameSite: "lax", // או "strict" לפי הצורך
      maxAge: 24 * 60 * 60 * 1000 // 1 יום
    });

    res.json({
      success: true,
      message: "התחברות הצליחה",
      data: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
      }
    });

  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ success: false, message: "שגיאה בשרת" });
  }
}
  async getAllUsers(req: Request, res: Response) {
    try {
      const users = await userService.getAllUsers();
      res.json({ success: true, data: users });
    } catch (error: unknown) {
      if (error instanceof Error) {
        res.status(500).json({ success: false, message: error.message });
      } else {
        res.status(500).json({ success: false, message: "Unknown error" });
      }
    }
  }

  async getUserById(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);
      const user = await userService.getUserById(id);
      if (!user)
        return res.status(404).json({ success: false, message: "User not found" });
      res.json({ success: true, data: user });
    } catch (error: unknown) {
      if (error instanceof Error) {
        res.status(500).json({ success: false, message: error.message });
      } else {
        res.status(500).json({ success: false, message: "Unknown error" });
      }
    }
  }

  async getUserByEmail(req: Request, res: Response) {
    try {
      const email = req.params.email;
      const user = await userService.getUserByEmail(email);
      if (!user)
        return res.status(404).json({ success: false, message: "User not found" });
      res.json({ success: true, data: user });
    } catch (error: unknown) {
      if (error instanceof Error) {
        res.status(500).json({ success: false, message: error.message });
      } else {
        res.status(500).json({ success: false, message: "Unknown error" });
      }
    }
  }

  async createUser(req: Request, res: Response) {
    console.log("📥 Received POST request:", req.body);
    try {
      const { password, email, ...rest } = req.body;

      // בדיקת משתמש קיים לפי אימייל
      const existingUser = await userService.getUserByEmail(email);
      if (existingUser) {
        return res
          .status(400)
          .json({ success: false, message: "משתמש כבר קיים" });
      }

      // הצפנת סיסמה
      const hashedPassword = await bcrypt.hash(password, 10);
      // יצירת אובייקט משתמש חדש
      const userToCreate = { ...rest, email, password: hashedPassword };

      await userService.createUser(userToCreate);

      res.status(201).json({ success: true, message: `המשתמש ${userToCreate.firstName} נוצר בהצלחה`, data: userToCreate });

    } catch (error) {
      console.error("Error in createUser:", error);
      res
        .status(500)
        .json({ success: false, message: "אירעה שגיאה ביצירת המשתמש" });
    }
  }

  async updateUser(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);
      const updatedUser = await userService.updateUser(id, req.body);
      if (!updatedUser)
        return res.status(404).json({ success: false, message: "User not found" });
      res.json({ success: true, data: updatedUser });
    } catch (error: unknown) {
      if (error instanceof Error) {
        res.status(500).json({ success: false, message: error.message });
      } else {
        res.status(500).json({ success: false, message: "Unknown error" });
      }
    }
  }

  async deleteUser(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);
      const success = await userService.deleteUser(id);
      if (!success)
        return res.status(404).json({ success: false, message: "User not found" });
      res.json({ success: true, message: "User deleted" });
    } catch (error: unknown) {
      if (error instanceof Error) {
        res.status(500).json({ success: false, message: error.message });
      } else {
        res.status(500).json({ success: false, message: "Unknown error" });
      }
    }
  }
}

export const userController = new UserController();
