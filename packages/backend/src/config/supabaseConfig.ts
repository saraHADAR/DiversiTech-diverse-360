// import { createClient } from '@supabase/supabase-js'
// import dotenv from 'dotenv'
// dotenv.config(); 

// process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';//לטפל בזה

// const supabaseUrl: string | undefined = process.env.SUPABASE_URL
// const supabaseKey: string | undefined = process.env.SUPABASE_ANON_KEY

// if (!supabaseUrl || !supabaseKey) {
//   throw new Error('Missing SUPABASE_URL or SUPABASE_KEY environment variables.')
// }

// export const supabase = createClient(supabaseUrl, supabaseKey)

import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config();

process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';//לטפל בזה

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY; // עדיף להשתמש במפתח Service Role בשרת

if (!supabaseUrl) {
  throw new Error('Missing SUPABASE_URL environment variable.');
}

if (!supabaseKey) {
  throw new Error('Missing SUPABASE_SERVICE_ROLE_KEY environment variable.');
}

export const supabase = createClient(supabaseUrl, supabaseKey);
