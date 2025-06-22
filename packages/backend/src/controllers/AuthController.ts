import { Request, Response } from "express";
import { userService } from "../services/UserService";

export const authController = {
  async login(req: Request, res: Response) {
    try {
      const { userName, password } = req.body;

      if (!userName || !password) {
        return res.status(400).json({
          success: false,
          message: "שם משתמש וסיסמה נדרשים",
        });
      }

      const result = await userService.login(userName, password);

      return res.json({
        success: true,
        message: "התחברת בהצלחה",
        data: result,
      });
    } catch (error: any) {
      return res.status(401).json({
        success: false,
        message: error.message || "שגיאה בהתחברות",
      });
    }
  },
}; 