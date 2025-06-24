import { CourseVideo } from "../models/CourseModel";
import { supabase } from '../config/supabaseConfig';

const TABLE_NAME = 'course_videos';
const STORAGE_BUCKET = 'course-videos'; // שם הבאקט ב-Supabase Storage

export const videoService = {
  async getVideosByCourseId(course_id: string): Promise<CourseVideo[]> {
    const { data, error } = await supabase
      .from(TABLE_NAME)
      .select('*')
      .eq('course_id', course_id);
    if (error) throw error;
    return data as CourseVideo[];
  },

  async getVideoById(id: string): Promise<CourseVideo | null> {
    const { data, error } = await supabase
      .from(TABLE_NAME)
      .select('*')
      .eq('id', id)
      .single();
    if (error) throw error;
    return data;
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
    const { data: videos, error: fetchError } = await supabase
      .from(TABLE_NAME)
      .select('video_path')
      .eq('course_id', course_id);

    if (fetchError) throw fetchError;

    for (const video of videos || []) {
      if (video.video_path) {
        const { error: deleteError } = await supabase.storage
          .from(STORAGE_BUCKET)
          .remove([video.video_path]);
        if (deleteError) {
          console.error('Error deleting video file from storage:', deleteError);
        }
      }
    }

    const { error } = await supabase
      .from(TABLE_NAME)
      .delete()
      .eq('course_id', course_id);

    if (error) throw error;

    console.log('Deleted videos from DB and storage for course:', course_id);
    return true;
  },

  async updateVideo(
    id: string,
    updatedData: Partial<Pick<CourseVideo, 'title' | 'description'>>,
    newFileBuffer?: Buffer,
    originalFileName?: string,
    oldFilePath?: string
  ): Promise<CourseVideo[]> {
    // אם יש קובץ חדש, נמחק את הישן מה־Storage
    if (newFileBuffer && originalFileName && oldFilePath) {
      const rem = await supabase.storage
        .from(STORAGE_BUCKET)
        .remove([oldFilePath]);
      if (rem.error) throw rem.error;

      // מייצרים נתיב חדש
      const ext = originalFileName.split('.').pop();
      const filePath = `${id}-${Date.now()}.${ext}`;
      const contentType: Record<string,string> = {
        mp4: 'video/mp4',
        mov: 'video/quicktime',
        webm: 'video/webm'
      };
      const ct = contentType[ext!] || 'application/octet-stream';

      const up = await supabase.storage
        .from(STORAGE_BUCKET)
        .upload(filePath, newFileBuffer, { contentType: ct, upsert: true });
      if (up.error) throw up.error;

      // נעדכן גם את עמודת video_path
      (updatedData as any).video_path = filePath;
    }

    // בשלב הזה updatedData מכיל title, description ואולי video_path
    const { data, error } = await supabase
      .from(TABLE_NAME)
      .update(updatedData)
      .eq('id', id)
      .select('*');
    if (error) throw error;
    return data as CourseVideo[];
  },

  async deleteVideo(id: string): Promise<boolean> {
    const { data: video, error: fetchError } = await supabase
      .from(TABLE_NAME)
      .select('video_path')
      .eq('id', id)
      .single();
    if (fetchError) throw fetchError;

    if (video?.video_path) {
      const { error: deleteError } = await supabase.storage
        .from(STORAGE_BUCKET)
        .remove([video.video_path]);
      if (deleteError) {
        console.error('Error deleting video file from storage:', deleteError);
      }
    }

    const { error } = await supabase
      .from(TABLE_NAME)
      .delete()
      .eq('id', id);
    if (error) throw error;
    return true;
  }
};
