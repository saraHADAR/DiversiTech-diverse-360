import { supabase } from '../config/supabaseConfig';
import { AuthEvent } from '../models/AuthEventModel';

export const logAuthEvent = async (event: AuthEvent): Promise<void> => {
  console.log("📥 Supabase insert attempt:", event);
  const { error } = await supabase.from('auth_events').insert([event]);
  if (error) {
    console.error("❌ Supabase insert error:", error);
    throw new Error(`Error logging auth event: ${error.message}`);
  }
};

