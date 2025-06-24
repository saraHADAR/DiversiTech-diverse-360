import { CourseVideo } from "../models/CourseModel";
import { supabase } from '../config/supabaseConfig';

const TABLE_NAME = 'course_videos';

export const videoService = {
  async getVideosByCourseId(course_id: string): Promise<CourseVideo[]> {
    const { data, error } = await supabase
      .from(TABLE_NAME)
      .select('*')
      .eq('course_id', course_id);
    if (error) throw error;
    return data as CourseVideo[];
  },

  async createVideo(videoData: any): Promise<any> {
    const { data, error } = await supabase
      .from(TABLE_NAME)
      .insert([videoData])
      .select();
    if (error) throw error;
    return data;
  },
async deleteVideosByCourseId(course_id: string): Promise<boolean> {
  // ראשית, שלוף את כל הקבצים שקשורים לקורס כדי לקבל את הנתיב שלהם
  const { data: videos, error: fetchError } = await supabase
    .from(TABLE_NAME)
    .select('video_path') // או video_url, תלוי איך אתה שומר את הנתיב
    .eq('course_id', course_id);

  if (fetchError) throw fetchError;

  // מחיקת הקבצים מה-Storage אחד-אחד
  for (const video of videos || []) {
    if (video.video_path) {
      const { error: deleteError } = await supabase.storage
        .from('course-videos') // שם הבאקט שלך
        .remove([video.video_path]); // או video.video_url, תלוי איך אתה שומר את הנתיב

      if (deleteError) {
        console.error('Error deleting video file from storage:', deleteError);
        // תוכל לבחור להמשיך למחוק את שאר הקבצים או לזרוק שגיאה
      }
    }
  }

  // לאחר מחיקת הקבצים מה-Storage, מחק את הרשומות מהמסד
  const { error } = await supabase
    .from(TABLE_NAME)
    .delete()
    .eq('course_id', course_id);

  if (error) throw error;

  console.log('Deleted videos from DB and storage for course:', course_id);
  return true;
}
,


  async updateVideo(id: string, updatedData: Partial<CourseVideo>): Promise<CourseVideo[]> {
    const { data, error } = await supabase
      .from(TABLE_NAME)
      .update(updatedData)
      .eq('id', id)
      .select('*');
    if (error) throw error;
    return data as CourseVideo[];
  },

  async deleteVideo(id: string): Promise<boolean> {
    const { error } = await supabase
      .from(TABLE_NAME)
      .delete()
      .eq('id', id);
    if (error) throw error;
    return true;
  }
};
