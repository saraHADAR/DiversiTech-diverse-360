// import dotenv from 'dotenv';
// dotenv.config();

<<<<<<< HEAD
const supabaseUrl = process.env.SUPABASE_URL!;
const supabaseKey = process.env.SUPABASE_KEY!;
export const supabase = createClient(supabaseUrl, supabaseKey);
import { createClient } from '@supabase/supabase-js';
=======
// const supabaseUrl = process.env.SUPABASE_URL!;
// const supabaseKey = process.env.SUPABASE_KEY!;
// export const supabase = createClient(supabaseUrl, supabaseKey);
// import { createClient } from '@supabase/supabase-js';

import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.REACT_APP_SUPABASE_URL!;
const supabaseAnonKey = process.env.REACT_APP_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
>>>>>>> d8d2078d775cf1ac477af54ab33251b3252437e3
