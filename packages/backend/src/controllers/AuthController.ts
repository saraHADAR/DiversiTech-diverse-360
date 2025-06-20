import { Request, Response } from "express";
import { userService } from "../services/UserService";
import { createJwtForUser } from '../services/jwtService';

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

  async googleLogin(req: Request, res: Response) {
    console.log('🔵 [Google Login] Route hit');
    try {
      const { idToken, user } = req.body;
      console.log('📦 [Google Login] Received data:', { hasIdToken: !!idToken, hasUser: !!user });

      // For now, we'll just use the user data from the frontend
      // In production, you should verify the token
      if (!user || !user.email) {
        throw new Error('No user data provided');
      }

      console.log('✅ [Google Login] User data received:', user.email);

      // Check if user exists in database
      try {
        const existingUser = await userService.getUserByEmail(user.email);
        if (!existingUser) {
          throw new Error('User not found');
        }
        console.log('👤 [Google Login] User found in database:', existingUser.email);

        // User exists - create JWT and login
        const token = createJwtForUser(existingUser);
        console.log('✨ [Google Login] JWT created for existing user:', existingUser.email);
        
        res.json({ 
          success: true, 
          data: { user: existingUser, token },
          isNewUser: false
        });
      } catch (dbError) {
        // User doesn't exist - return user data for registration
        console.log('🆕 [Google Login] User not found, needs registration:', user.email);
        
        const userData = {
          id: user.uid || `google_${user.email}`,
          email: user.email,
          first_name: user.displayName?.split(' ')[0] || '',
          last_name: user.displayName?.split(' ').slice(1).join(' ') || '',
          role: 'student',
          is_active: true,
          group: '',
          phone: '',
        };

        res.json({ 
          success: true, 
          data: { user: userData },
          isNewUser: true,
          message: 'User needs to complete registration'
        });
      }
    } catch (error: any) {
      console.error('🔴 [Google Login] Error:', error);
      res.status(401).json({ 
        success: false, 
        message: 'Google login failed', 
        error: error.message 
      });
    }
  },

  async githubLogin(req: Request, res: Response) {
    console.log('🔵 [GitHub Login] Route hit');
    try {
      const { idToken, user } = req.body;
      console.log('📦 [GitHub Login] Received data:', { hasIdToken: !!idToken, hasUser: !!user });

      if (!user || !user.email) {
        throw new Error('No user data provided');
      }

      console.log('✅ [GitHub Login] User data received:', user.email);

      // Check if user exists in database
      try {
        const existingUser = await userService.getUserByEmail(user.email);
        if (!existingUser) {
          throw new Error('User not found');
        }
        console.log('👤 [GitHub Login] User found in database:', existingUser.email);

        // User exists - create JWT and login
        const token = createJwtForUser(existingUser);
        console.log('✨ [GitHub Login] JWT created for existing user:', existingUser.email);

        res.json({
          success: true,
          data: { user: existingUser, token },
          isNewUser: false
        });
      } catch (dbError) {
        // User doesn't exist - return user data for registration
        console.log('🆕 [GitHub Login] User not found, needs registration:', user.email);

        const userData = {
          id: user.uid || `github_${user.email}`,
          email: user.email,
          first_name: user.displayName?.split(' ')[0] || '',
          last_name: user.displayName?.split(' ').slice(1).join(' ') || '',
          role: 'student',
          is_active: true,
          group: '',
          phone: '',
        };

        res.json({
          success: true,
          data: { user: userData },
          isNewUser: true,
          message: 'User needs to complete registration'
        });
      }
    } catch (error: any) {
      console.error('🔴 [GitHub Login] Error:', error);
      res.status(401).json({
        success: false,
        message: 'GitHub login failed',
        error: error.message
      });
    }
  }
}; 