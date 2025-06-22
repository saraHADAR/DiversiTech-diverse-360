// VideoService (חדש!)
import { CourseVideo } from "../models/CourseModel";
import { supabase } from '../config/supabaseConfig';
const TABLE_NAME = 'course_videos';
export const videoService = {
  async getVideosByCourseId(course_id: string): Promise<CourseVideo[]> {
    const { data, error } = await supabase.from(TABLE_NAME)
      .select('*').eq('course_id', course_id);
    if (error) throw error;
    return data as CourseVideo[];
  },

  async createVideo(videoData: CourseVideo): Promise<CourseVideo[]> {
    const { data, error } = await supabase.from(TABLE_NAME)
      .insert([videoData]).select();
    if (error) throw error;
    return data as CourseVideo[];
  },
  async deleteVideosByCourseId(course_id: string): Promise<boolean> {
  const { error } = await supabase.from(TABLE_NAME).delete().eq('course_id', course_id);
  if (error) throw error;
  return true;
},

  async updateVideo(id: string, updatedData: Partial<CourseVideo>): Promise<CourseVideo[]> {
    const { data, error } = await supabase.from(TABLE_NAME)
      .update(updatedData).eq('id', id).select('*');
    if (error) throw error;
    return data as CourseVideo[];
  },

  async deleteVideo(id: string): Promise<boolean> {
    const { error } = await supabase.from(TABLE_NAME)
      .delete().eq('id', id);
    if (error) throw error;
    return true;
  }
}
