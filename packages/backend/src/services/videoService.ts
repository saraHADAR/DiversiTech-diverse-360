// VideoService (חדש!)
import { CourseVideo } from "../models/CourseModel";
import { supabase } from '../config/supabaseConfig';
const TABLE_NAME = 'course_videos';
export const videoService = {
  async getVideosByCourseId(courseId: string): Promise<CourseVideo[]> {
    const { data, error } = await supabase.from(TABLE_NAME)
      .select('*').eq('courseId', courseId);
    if (error) throw error;
    return data as CourseVideo[];
  },

  async createVideo(videoData: CourseVideo): Promise<CourseVideo[]> {
    const { data, error } = await supabase.from(TABLE_NAME)
      .insert([videoData]).select();
    if (error) throw error;
    return data as CourseVideo[];
  },
  async deleteVideosByCourseId(courseId: string): Promise<boolean> {
  const { error } = await supabase.from(TABLE_NAME).delete().eq('courseId', courseId);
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
