import { createClient } from '@supabase/supabase-js'
import dotenv from 'dotenv'
dotenv.config(); 



const supabaseUrl = process.env.SUPABASE_URL as string;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY as string;
// const supabaseUrl: string | undefined = process.env.SUPABASE_URL
// const supabaseKey: string | undefined = process.env.SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseKey) {
  throw new Error('Missing SUPABASE_URL or SUPABASE_KEY environment variables.')
}

export const supabase = createClient(supabaseUrl, supabaseKey)