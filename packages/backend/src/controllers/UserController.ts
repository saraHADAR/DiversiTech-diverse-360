import { Request, Response } from "express";
import { userService } from "../services/UserService";
import bcrypt from "bcryptjs";
import jwt from 'jsonwebtoken';
import csv from 'csv-parser';
import fs from 'fs';
import path from 'path';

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
        {  role: user.role, email: user.email },
        process.env.JWT_SECRET as string,
        { expiresIn: "1d" }
      );

      res.cookie("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 24 * 60 * 60 * 1000
      });

      res.json({
        success: true,
        message: "התחברות הצליחה",
        data: {
          // id: user.id,
          email: user.email,
          first_name: user.firstName,
          last_name: user.lastName,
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
      res.status(500).json({ success: false, message: error instanceof Error ? 
        error.message : "Unknown error" });
    }
  }

  async getUserById(req: Request, res: Response) {
    try {
      const id: string = req.params.id;
      const user = await userService.getUserById(id);
      if (!user)
        return res.status(404).json({ success: false, message: "User not found" });
      res.json({ success: true, data: user });
    } catch (error: unknown) {
      res.status(500).json({ success: false, message: error instanceof Error ? error.message : "Unknown error" });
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
      res.status(500).json({ success: false, message: error instanceof Error ? error.message : "Unknown error" });
    }
  }

  async createUser(req: Request, res: Response) {
  console.log("📥 Received POST request:", req.body);
  try {
    const {
      firstName,
      lastName,
      email,
      password,
      phone,
      createdAt= new Date().toISOString(),
    } = req.body;
    const existingUser = await userService.getUserByEmail(email);
    if (existingUser) {
      return res.status(400).json({ success: false, message: "אימייל כבר קיים" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await userService.createUser({
  firstName,
  lastName,
  email,
  password: hashedPassword,
  phone,
   role: 'student', // Default role, can be changed later
  createdAt: new Date()
});


    res.status(201).json({
      success: true,
      message: `המשתמש ${firstName} נוצר בהצלחה`,
    });

  } catch (error) {
    console.error("Error in createUser:", error);
    res.status(500).json({ success: false, message: "אירעה שגיאה ביצירת המשתמש" });
  }
}


  async updateUser(req: Request, res: Response) {
    try {
      const id: string = req.params.id;
      const updatedUser = await userService.updateUser(id, req.body);
      if (!updatedUser)
        return res.status(404).json({ success: false, message: "User not found" });
      res.json({ success: true, data: updatedUser });
    } catch (error: unknown) {
      res.status(500).json({ success: false, message: error instanceof Error ? error.message : "Unknown error" });
    }
  }

  async deleteUser(req: Request, res: Response) {
    try {
      const id: string = req.params.id;
      const success = await userService.deleteUser(id);
      if (!success)
        return res.status(404).json({ success: false, message: "User not found" });
      res.json({ success: true, message: "User deleted" });
    } catch (error: unknown) {
      res.status(500).json({ success: false, message: error instanceof Error 
        ? error.message : "Unknown error" });
    }
  }
   async importUsersFromCSV(req: Request, res: Response) {
    try {
      if (!req.file) {
        return res.status(400).json({ success: false, message: "לא נבחר קובץ" });
      }

      const filePath = req.file.path;
      const results: any[] = [];
      const errors: string[] = [];
      let successCount = 0;
      let errorCount = 0;

      // קריאת הקובץ CSV
      const stream = fs.createReadStream(filePath)
        .pipe(csv())
        .on('data', (data) => results.push(data))
        .on('end', async () => {
          try {
            // עיבוד כל שורה
            for (let i = 0; i < results.length; i++) {
              const row = results[i];
              const rowNumber = i + 2; // +2 כי אינדקס מתחיל מ-0 ויש שורת כותרות
              
              try {
                // וולידציה של השדות הנדרשים
                if (!row.firstName || !row.lastName || !row.email || !row.password) {
                  errors.push(`שורה ${rowNumber}: חסרים שדות חובה (firstName, lastName, email, password)`);
                  errorCount++;
                  continue;
                }

                // בדיקת פורמט אימייל בסיסי
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(row.email)) {
                  errors.push(`שורה ${rowNumber}: פורמט אימייל לא תקין`);
                  errorCount++;
                  continue;
                }

                // בדיקת אם המשתמש כבר קיים
                const existingUser = await userService.getUserByEmail(row.email);
                if (existingUser) {
                  errors.push(`שורה ${rowNumber}: אימייל ${row.email} כבר קיים במערכת`);
                  errorCount++;
                  continue;
                }

                // יצירת משתמש
                const hashedPassword = await bcrypt.hash(row.password, 10);
                
                await userService.createUser({
                  firstName: row.firstName.trim(),
                  lastName: row.lastName.trim(),
                  email: row.email.trim().toLowerCase(),
                  password: hashedPassword,
                  phone: row.phone || null,
                  role: row.role === 'manager' ? 'manager' : 'student',
                  createdAt: new Date()
                });

                successCount++;
              } catch (error) {
                errors.push(`שורה ${rowNumber}: שגיאה ביצירת המשתמש - ${error instanceof Error ? error.message : 'שגיאה לא ידועה'}`);
                errorCount++;
              }
            }

            // מחיקת הקובץ הזמני
            fs.unlinkSync(filePath);

            res.json({
              success: true,
              message: `הייבוא הושלם`,
              data: {
                totalProcessed: results.length,
                successCount,
                errorCount,
                errors: errors.slice(0, 10) // מגביל ל-10 שגיאות ראשונות
              }
            });

          } catch (error) {
            // מחיקת הקובץ הזמני במקרה של שגיאה
            if (fs.existsSync(filePath)) {
              fs.unlinkSync(filePath);
            }
            console.error("Error processing CSV:", error);
            res.status(500).json({ success: false, message: "שגיאה בעיבוד הקובץ" });
          }
        });

    } catch (error) {
      console.error("Error in importUsersFromCSV:", error);
      res.status(500).json({ success: false, message: "שגיאה בייבוא הקובץ" });
    }
  }

  async exportUsersToCSV(req: Request, res: Response) {
    try {
      const users = await userService.getAllUsers();
      
      // יצירת נתונים ל-CSV
      const csvData = users.map(user => ({
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        phone: user.phone || '',
        role: user.role,
        createdAt: user.createdAt.toISOString().split('T')[0] // תאריך בפורמט YYYY-MM-DD
      }));

      // יצירת כותרות CSV
      const csvHeaders = 'firstName,lastName,email,phone,role,createdAt\n';
      
      // יצירת תוכן CSV
      const csvContent = csvHeaders + csvData.map(row => 
        `${row.firstName},${row.lastName},${row.email},${row.phone},${row.role},${row.createdAt}`
      ).join('\n');

      // הגדרת headers לתגובה
      res.setHeader('Content-Type', 'text/csv; charset=utf-8');
      res.setHeader('Content-Disposition', `attachment; filename="users_export_${new Date().toISOString().split('T')[0]}.csv"`);
      
      // שליחת תוכן CSV
      res.send('\uFEFF' + csvContent); // BOM עבור תמיכה בעברית באקסל
      
    } catch (error) {
      console.error("Error in exportUsersToCSV:", error);
      res.status(500).json({ success: false, message: "שגיאה בייצוא הקובץ" });
    }
  }
}

export const userController = new UserController();