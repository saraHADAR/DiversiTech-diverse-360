import { supabase } from '../config/supabaseConfig';
import { Course } from '../models/CourseModel';

export const updateCourse = async (
  id: string, // שים לב, עכשיו זה string ולא number
  updatedData: Partial<Course>
): Promise<Course[]> => {
  const { data: existing, error: fetchError } = await supabase
    .from('course')
    .select()
    .eq('id', id) // לא צריך המרה
    .maybeSingle();

  if (fetchError) {
    console.error('❌ שגיאה באחזור הקורס:', fetchError);
    throw new Error('שגיאה באחזור הנתונים ממסד הנתונים');
  }

  if (!existing) {
    throw new Error(`קורס עם מזהה ${id} לא נמצא`);
  }

  const { data, error } = await supabase
    .from('course')
    .update(updatedData)
    .eq('id', id) // נשאר string
    .select();

  console.log('✅ עדכון קורס:', data);

  if (error) {
    console.error('❌ שגיאה בעדכון הקורס:', error);
    throw new Error('שגיאה בעדכון הקורס');
  }

  return data as Course[];
};
