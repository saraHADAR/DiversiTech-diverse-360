import { Course } from "../models/CourseModel";
import { supabase } from '../config/supabaseConfig';
import { uploadFile, deleteFile } from './supabaseUploadIntoStorageService';

const BUCKET_NAME = 'course-videos';

const getStorageFilePathFromPublicUrl = (publicUrl: string): string => {
  try {
    const url = new URL(publicUrl);
    const parts = url.pathname.split(`/public/${BUCKET_NAME}/`);
    if (parts.length < 2) throw new Error('Invalid public URL format');
    return parts[1]; // מחזיר "courses/filename.mp4"
  } catch {
    throw new Error('Invalid URL');
  }
}

export const courseService = {
  async getAllCourses(): Promise<Course[]> {
    const { data, error } = await supabase.from("course").select("*");
    if (error) throw error;
    if (!data) return [];

    const coursesWithUrls = data.map(course => {
    if (!course.videoPath) {
      console.warn(`Course ${course.title} missing videoPath`);
      return { ...course, videoUrl: null };
    }

    const { data: publicUrlData } = supabase
      .storage
      .from(BUCKET_NAME)
      .getPublicUrl(course.videoPath);

    const publicUrl = publicUrlData.publicUrl;

    return { ...course, videoUrl: publicUrl }; // לא רק path אלא URL מלא
});

    return coursesWithUrls as Course[];
  },
 async getCourseByName(title: string): Promise<Course | null> {
        const { data, error } = await supabase
            .from('course').select('*').ilike('title', title)

        if (error) {
            if (error.message.includes("No rows found")) return null
            throw error
        }

        if (!data || data.length === 0) return null
        return data[0] as Course
    },


    async getCoursesBySubject(subject: string): Promise<Course[]> {
        const { data, error } = await supabase
            .from('course').select('*').ilike('subject', `${subject}`)

        if (error) {
            console.error('Error fetching courses by subject:', error)
            throw error
        }

        return data as Course[] || []
    },
    async getCoursesByCategory(category: string): Promise<Course[]> {
        const { data, error } = await supabase
            .from("course")
            .select("*")
            .eq("category", category);

        if (error) {
            console.error("Supabase error:", error);
            throw error;
        }

        return data as Course[];
    },


    async getCoursesByLecturer(lecturer: string): Promise<Course[]> {
        const { data, error } = await supabase
            .from("course")
            .select("*")
            .eq("lecturer", lecturer);

        if (error) {
            console.error("Supabase error:", error);
            throw error;
        }

        return data as Course[];
    },
  // דוגמא לפונקציה אחרת – שווה לעדכן גם בה את הטיפול ב-videoPath במידה ונדרש
  async createCourse(courseData: Course, videoFile?: Buffer, originalFileName?: string): Promise<Course[]> {
    let videoUrl = courseData.videoUrl || '';
    let videoPath = courseData.videoPath || '';

    if (videoFile && originalFileName) {
      const fileExt = originalFileName.split('.').pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
      const filePath = `courses/${fileName}`;

      const contentTypeMap: Record<string, string> = {
        mp4: 'video/mp4',
        mov: 'video/quicktime',
        webm: 'video/webm',
      };
      const contentType = contentTypeMap[fileExt || ''] || 'application/octet-stream';

      await uploadFile(BUCKET_NAME, filePath, videoFile, contentType);

      const { data: urlData } = supabase.storage.from(BUCKET_NAME).getPublicUrl(filePath);
      if (!urlData || !urlData.publicUrl) {
        throw new Error('Could not generate public URL for video');
      }
      videoUrl = urlData.publicUrl;
      videoPath = filePath;
    }

    const courseToInsert = {
      ...courseData,
      videoUrl,
      videoPath,
    };

    const { data, error } = await supabase
      .from('course')
      .insert([courseToInsert])
      .select();

    if (error) throw error;
    if (!data) throw new Error('Insert returned no data');
    return data as Course[];
  },

  async updateCourse(
    id: string,
    updatedData: Partial<Course>,
    newVideoFile?: Buffer,
    originalFileName?: string
  ): Promise<Course[]> {
    const { data: existing, error: fetchError } = await supabase
      .from('course')
      .select()
      .eq('id', id)
      .maybeSingle();

    if (fetchError) throw fetchError;
    if (!existing) throw new Error(`Course with id ${id} not found`);

    if (newVideoFile && originalFileName) {
      // מחיקת קובץ ישן
      if (existing.videoPath) {
        try {
          await deleteFile(BUCKET_NAME, existing.videoPath);
        } catch (err) {
          console.warn('Error deleting old video:', err);
        }
      }

      const fileExt = originalFileName.split('.').pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
      const filePath = `courses/${fileName}`;

      const contentTypeMap: Record<string, string> = {
        mp4: 'video/mp4',
        mov: 'video/quicktime',
        webm: 'video/webm',
      };
      const contentType = contentTypeMap[fileExt || ''] || 'application/octet-stream';

      const uploadResult = await uploadFile(BUCKET_NAME, filePath, newVideoFile, contentType);
      if (!uploadResult) throw new Error('Upload failed');

      const { data: urlData } = supabase.storage.from(BUCKET_NAME).getPublicUrl(filePath);
      if (!urlData || !urlData.publicUrl) throw new Error('Failed to generate public URL');

      updatedData.videoUrl = urlData.publicUrl;
      updatedData.videoPath = filePath;
    }

    // אם לא נבחר וידאו חדש, נשמור את מה שקיים ב-db (אם קיים)
    else if (!newVideoFile && !originalFileName && updatedData.videoUrl) {
      updatedData.videoUrl = updatedData.videoUrl;
      updatedData.videoPath = existing.videoPath;
    }

    else {
      // לא נגע בווידאו - משאירים כפי שהוא
      delete updatedData.videoUrl;
      delete updatedData.videoPath;
    }

    const { data, error } = await supabase
      .from('course')
      .update(updatedData)
      .eq('id', id)
      .select('*');

    if (error) throw error;
    if (!data || data.length === 0) throw new Error('Update failed - no data returned');

    return data as Course[];
  },

  async deleteCourse(id: string): Promise<boolean> {
    const { data: existingCourse, error: fetchError } = await supabase
      .from('course')
      .select('videoPath')
      .eq('id', id)
      .maybeSingle();

    if (fetchError) {
      if (fetchError.message.includes("No rows found")) return false;
      throw fetchError;
    }
    if (!existingCourse) return false;

    if (existingCourse.videoPath) {
      try {
        const { error: deleteError } = await supabase.storage.from(BUCKET_NAME).remove([existingCourse.videoPath]);
        if (deleteError) {
          console.warn('Failed to delete video from storage:', deleteError.message);
        }
      } catch (err) {
        console.warn('Error deleting video file:', err);
      }
    }

    const { error } = await supabase
      .from('course')
      .delete()
      .eq('id', id);

    if (error) throw error;
    return true;
  }
}
