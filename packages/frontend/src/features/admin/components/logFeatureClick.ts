import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.REACT_APP_SUPABASE_URL!;
const supabaseAnonKey = process.env.REACT_APP_SUPABASE_ANON_KEY!;

const supabase = createClient(supabaseUrl, supabaseAnonKey);

export const logFeatureClick = async ({
  userId,
  featureName,
  screen,
}: {
  userId: string;
  featureName: string;
  screen: string;
}) => {
  const { error } = await supabase.from('feature_clicks').insert([
    {
      user_id: userId,
      feature_name: featureName,
      screen,
    },
  ]);

  if (error) {
    console.error('שגיאה בשליחת לחיצה:', error.message);
  }
};
