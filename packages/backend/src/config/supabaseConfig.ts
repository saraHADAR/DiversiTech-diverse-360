// import { createClient } from '@supabase/supabase-js'
// import dotenv from 'dotenv';

// dotenv.config();

// const supabaseUrl = process.env.SUPABASE_URL as string;
// const supabaseKey = process.env.SUPABASE_ANON_KEY as string;

// console.log('SUPABASE_URL:', process.env.SUPABASE_URL);
// console.log('SUPABASE_ANON_KEY:', process.env.SUPABASE_ANON_KEY);


// export const supabase = createClient(supabaseUrl, supabaseKey);


// import { createClient } from '@supabase/supabase-js';
// import dotenv from 'dotenv';

// dotenv.config(); // חובה! זה טוען את הקובץ .env

// export const supabase = createClient(
//   process.env.SUPABASE_URL as string,
//   process.env.SUPABASE_ANON_KEY as string
// );

import { createClient } from '@supabase/supabase-js'
import dotenv from 'dotenv'
dotenv.config(); 

const supabaseUrl: string | undefined = process.env.SUPABASE_URL
const supabaseKey: string | undefined = process.env.SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseKey) {
  throw new Error('Missing SUPABASE_URL or SUPABASE_KEY environment variables.')
}

export const supabase = createClient(supabaseUrl, supabaseKey)