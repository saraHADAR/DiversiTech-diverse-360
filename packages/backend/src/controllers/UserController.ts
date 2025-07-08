import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { supabase } from '../config/supabaseConfig';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

export const register = async (req: Request, res: Response) => {
  console.log("Register body:", req.body);
  
  try {
    const { first_name, last_name, email, phone, password, role } = req.body;
    
    // בדיקת שדות חובה
    if (!email || !password) {
      return res.status(400).json({ 
        success: false, 
        message: 'אימייל וסיסמה הם שדות חובה' 
      });
    }
    
    if (!first_name || !last_name) {
      return res.status(400).json({ 
        success: false, 
        message: 'שם פרטי ושם משפחה הם שדות חובה' 
      });
    }

    // בדיקת תקינות אימייל
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ 
        success: false, 
        message: 'פורמט אימייל לא תקין' 
      });
    }

    // בדיקת תקינות סיסמה
    if (password.length < 8) {
      return res.status(400).json({ 
        success: false, 
        message: 'סיסמה חייבת להכיל לפחות 8 תווים' 
      });
    }

    // בדיקת קיום משתמש - שימוש ב-maybeSingle() לבדיקה נכונה
    const { data: existingUser, error: checkError } = await supabase
      .from('users')
      .select('email')
      .eq('email', email)
      .maybeSingle();

    if (checkError && checkError.code !== 'PGRST116') {
      console.error('Database error:', checkError);
      return res.status(500).json({ 
        success: false, 
        message: 'שגיאה בבדיקת המשתמש' 
      });
    }

    if (existingUser) {
      return res.status(409).json({ 
        success: false, 
        message: 'משתמש עם אימייל זה כבר קיים במערכת' 
      });
    }

    // הצפנת סיסמה
    const hashedPassword = await bcrypt.hash(password, 12);

    // יצירת משתמש חדש
    const { data: newUser, error: insertError } = await supabase
      .from('users')
      .insert([{ 
        first_name, 
        last_name, 
        email, 
        phone: phone || null, 
        role: role || 'student', 
        password: hashedPassword,
        created_at: new Date().toISOString()
      }])
      .select('id, first_name, last_name, email, phone, role, created_at')
      .single();

    if (insertError) {
      console.error('Insert error:', insertError);
      // בדיקה מיוחדת לשגיאת unique constraint
      if (insertError.code === '23505') {
        return res.status(409).json({ 
          success: false, 
          message: 'משתמש עם אימייל זה כבר קיים במערכת' 
        });
      }
      return res.status(500).json({ 
        success: false, 
        message: 'שגיאה ביצירת המשתמש' 
      });
    }

    console.log('User created successfully:', newUser);
    
    res.status(201).json({
      success: true,
      message: `המשתמש ${first_name} ${last_name} נוצר בהצלחה`,
      data: newUser
    });
    
  } catch (error) {
    console.error("Register error:", error);
    res.status(500).json({ 
      success: false, 
      message: 'שגיאה כללית ביצירת המשתמש' 
    });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    
    if (!email || !password) {
      return res.status(400).json({ 
        success: false, 
        message: 'אימייל וסיסמה הם שדות חובה' 
      });
    }

    const { data: user, error } = await supabase
      .from('users')
      .select('*')
      .eq('email', email)
      .maybeSingle();

    if (error) {
      console.error('Login database error:', error);
      return res.status(500).json({ 
        success: false, 
        message: 'שגיאה בבדיקת המשתמש' 
      });
    }

    if (!user) {
      return res.status(401).json({ 
        success: false, 
        message: 'אימייל או סיסמה שגויים' 
      });
    }

    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(401).json({ 
        success: false, 
        message: 'אימייל או סיסמה שגויים' 
      });
    }

    const token = jwt.sign(
      { userId: user.id, role: user.role, email: user.email }, 
      JWT_SECRET, 
      { expiresIn: '24h' }
    );
    
    // הסרת סיסמה מהתוצאה
    const { password: _, ...userWithoutPassword } = user;

    res.json({ 
      success: true,
      message: 'התחברות בוצעה בהצלחה',
      token, 
      user: userWithoutPassword 
    });
    
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'שגיאה כללית בהתחברות' 
    });
  }
};

export const getUsers = async (_req: Request, res: Response) => {
  try {
    const { data, error } = await supabase
      .from('users')
      .select('id, first_name, last_name, email, phone, role, created_at')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Get users error:', error);
      return res.status(500).json({ 
        success: false, 
        message: 'שגיאה בטעינת רשימת המשתמשים' 
      });
    }

    res.json({
      success: true,
      data: data || []
    });
    
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'שגיאה כללית בטעינת המשתמשים' 
    });
  }
};

export const getUserById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    if (!id) {
      return res.status(400).json({ 
        success: false, 
        message: 'מזהה משתמש חובה' 
      });
    }

    const { data, error } = await supabase
      .from('users')
      .select('id, first_name, last_name, email, phone, role, created_at')
      .eq('id', id)
      .maybeSingle();

    if (error) {
      console.error('Get user by ID error:', error);
      return res.status(500).json({ 
        success: false, 
        message: 'שגיאה בטעינת פרטי המשתמש' 
      });
    }

    if (!data) {
      return res.status(404).json({ 
        success: false, 
        message: 'משתמש לא נמצא' 
      });
    }

    res.json({
      success: true,
      data: data
    });
    
  } catch (error) {
    console.error('Get user by ID error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'שגיאה כללית בטעינת המשתמש' 
    });
  }
};

export const updateUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    if (!id) {
      return res.status(400).json({ 
        success: false, 
        message: 'מזהה משתמש חובה' 
      });
    }

    // אם יש עדכון לאימייל, יש לבדוק ייחודיות
    if (updates.email) {
      const { data: existingUser } = await supabase
        .from('users')
        .select('id')
        .eq('email', updates.email)
        .neq('id', id)
        .maybeSingle();

      if (existingUser) {
        return res.status(409).json({ 
          success: false, 
          message: 'אימייל זה כבר קיים במערכת' 
        });
      }
    }

    // אם יש עדכון לסיסמה, יש לבצע הצפנה
    if (updates.password) {
      if (updates.password.length < 8) {
        return res.status(400).json({ 
          success: false, 
          message: 'סיסמה חייבת להכיל לפחות 8 תווים' 
        });
      }
      updates.password = await bcrypt.hash(updates.password, 12);
    }

    const { data, error } = await supabase
      .from('users')
      .update(updates)
      .eq('id', id)
      .select('id, first_name, last_name, email, phone, role, created_at')
      .maybeSingle();

    if (error) {
      console.error('Update user error:', error);
      return res.status(500).json({ 
        success: false, 
        message: 'שגיאה בעדכון המשתמש' 
      });
    }

    if (!data) {
      return res.status(404).json({ 
        success: false, 
        message: 'משתמש לא נמצא' 
      });
    }

    res.json({
      success: true,
      message: 'המשתמש עודכן בהצלחה',
      data: data
    });
    
  } catch (error) {
    console.error('Update user error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'שגיאה כללית בעדכון המשתמש' 
    });
  }
};

export const deleteUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    if (!id) {
      return res.status(400).json({ 
        success: false, 
        message: 'מזהה משתמש חובה' 
      });
    }

    const { error } = await supabase
      .from('users')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Delete user error:', error);
      return res.status(500).json({ 
        success: false, 
        message: 'שגיאה במחיקת המשתמש' 
      });
    }

    res.json({ 
      success: true,
      message: 'המשתמש נמחק בהצלחה' 
    });
    
  } catch (error) {
    console.error('Delete user error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'שגיאה כללית במחיקת המשתמש' 
    });
  }
};