import { supabase } from '../config/supabaseConfig';

interface CourseData {
  title: string;
  description: string;
  uploadDate: string; // אפשר גם Date אם את מתאמת סוגים
  videoUrl: string;
}

export async function createCourse(courseData: CourseData) {
  const { title, description, uploadDate, videoUrl } = courseData;

  const { data, error } = await supabase
    .from('courses')
    .insert([
      {
        title,
        description,
        upload_date: uploadDate,
        video_url: videoUrl,
      }
    ]);

  if (error) {
    throw new Error(error.message);
  }

  return data;
}
