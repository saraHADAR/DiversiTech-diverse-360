import { supabase } from '../../../config/supabaseConfig';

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
