import { createClient } from "@supabase/supabase-js";
import { User } from "../models/UserModel";

const supabaseUrl = process.env.SUPABASE_URL as string;
const supabaseKey = process.env.SUPABASE_ANON_KEY as string;
const supabase = createClient(supabaseUrl, supabaseKey);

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
    .maybeSingle();  // <--- כאן השינוי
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
    .maybeSingle();  // <--- כאן השינוי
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
      created_at: new Date().toISOString(), // תשימי לב לשם השדה בטבלה — אם זה createdAt או created_at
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
};
