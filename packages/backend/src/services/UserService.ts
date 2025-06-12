import { createClient } from '@supabase/supabase-js'
import { User } from "../models/UserModel"

const supabaseUrl = process.env.SUPABASE_URL as string
const supabaseKey = process.env.SUPABASE_ANON_KEY as string
const supabase = createClient(supabaseUrl, supabaseKey)

export const userService = {
  async getAllUsers(): Promise<User[]> {
    const { data, error } = await supabase.from('users').select('*')
    if (error) throw error
    return (data as User[]) || []
  },

  async getUserById(id: number): Promise<User | null> {
    const { data, error } = await supabase.from('users').select('*').eq('id', id).single()
    if (error) {
      if (error.message.includes("No rows found")) return null
      throw error
    }
    return data as User
  },

  async createUser(newUser: Omit<User, 'id'>): Promise<User> {
    const { data, error } = await supabase.from('users').insert(newUser).select().single()
    if (error) throw error
    return data as User
  },

  async updateUser(id: number, updates: Partial<Omit<User, 'id'>>): Promise<User | null> {
    const { data, error } = await supabase.from('users').update(updates).eq('id', id).select().single()
    if (error) {
      if (error.message.includes("No rows found")) return null
      throw error
    }
    return data as User
  },

  async deleteUser(id: number): Promise<boolean> {
    const { error } = await supabase.from('users').delete().eq('id', id)
    if (error) {
      if (error.message.includes("No rows found")) return false
      throw error
    }
    return true
  },
}
