import { createClient } from "@supabase/supabase-js";
import { User } from "../models/UserModel";

import bcrypt from "bcryptjs";

import jwt from "jsonwebtoken";

const supabaseUrl = process.env.SUPABASE_URL as string;
const supabaseKey = process.env.SUPABASE_ANON_KEY as string;
const supabase = createClient(supabaseUrl, supabaseKey);

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key";

export const userService = {
  async getAllUsers(): Promise<User[]> {
    const { data, error } = await supabase.from("users").select("*");
    if (error) throw error;
    return (data as User[]) || [];
  },

  async getUserById(id: number): Promise<User | null> {
    const { data, error } = await supabase
      .from("users")
      .select("*")
      .eq("id", id)
      .maybeSingle();
    if (error) {
      throw error;
    }
    return data as User | null;
  },

  async getUserByEmail(email: string): Promise<User | null> {
    const { data, error } = await supabase
      .from("users")
      .select("*")
      .eq("email", email)
      .maybeSingle();
    if (error) {
      throw error;
    }
    return data as User | null;
  },

  async createUser(newUser: Omit<User, "id">): Promise<void> {
    const userToInsert = {
      first_name: newUser.firstName,
      last_name: newUser.lastName,
      email: newUser.email,
      password: newUser.password,
      phone: newUser.phone,
      role: newUser.role,
      group: newUser.group,
      created_at: new Date().toISOString(),

      is_active: true,

    };

    const { error } = await supabase.from("users").insert([userToInsert]);
    if (error) {
      console.error("❌ Error in createUser:", error);
      throw error;
    }

    console.log("✅ User inserted successfully");
  },

  async updateUser(
    id: number,
    updates: Partial<Omit<User, "id">>
  ): Promise<User | null> {
    const { data, error } = await supabase
      .from("users")
      .update(updates)
      .eq("id", id)
      .select()
      .single();
    if (error) {
      if (error.message.includes("No rows found")) return null;
      throw error;
    }
    return data as User;
  },

  async deleteUser(id: number): Promise<boolean> {
    const { error } = await supabase.from("users").delete().eq("id", id);
    if (error) {
      if (error.message.includes("No rows found")) return false;
      throw error;
    }
    return true;
  },

  async login(userName: string, password: string): Promise<{ user: User; token: string }> {
    // Find user by email (as userName is currently used for email in frontend login form)
    const { data: user, error } = await supabase
      .from("users")
      .select("*")
      .eq("email", userName)
      .maybeSingle();

    if (error) {
      throw new Error("שגיאה בחיפוש המשתמש");
    }

    if (!user) {
      throw new Error("משתמש לא נמצא");
    }

    // Verify password
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      throw new Error("סיסמה שגויה");
    }

    // Generate JWT token
    const token = jwt.sign(
      { userId: user.id, role: user.role },
      JWT_SECRET,
      { expiresIn: "24h" }
    );

    // Remove password from user object
    const { password: _, ...userWithoutPassword } = user;

    return {
      user: userWithoutPassword,
      token,
    };
  },

};

