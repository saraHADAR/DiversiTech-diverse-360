
import { Course } from "../models/CourseModel"
import { supabase } from '../config/supabaseConfig';

export const courseService = {

    async getAllCourses(): Promise<Course[]> {
        const { data, error } = await supabase
            .from("course")
            .select("*");

        if (error) {
            console.error("Error fetching all courses:", error);
            throw error;
        }
        return data as Course[];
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
    async updateCourse(id: string, updatedData: Partial<Course>): Promise<Course[]> {
        const { data: existing, error: fetchError } = await supabase
            .from('course')
            .select()
            .eq('id', id)
            .maybeSingle();

        if (fetchError) {
            console.error('❌ שגיאה באחזור הקורס:', fetchError);
            throw fetchError;
        }

        if (!existing) {
            throw new Error(`קורס עם מזהה ${id} לא נמצא`);
        }

        const { data, error } = await supabase
            .from('course')
            .update(updatedData)
            .eq('id', id)
            .select();

        if (error) {
            console.error('❌ שגיאה בעדכון הקורס:', error);
            throw error;
        }

        console.log('✅ עדכון קורס:', data);
        return data as Course[];
    },
    async createCourse(courseData: Course) {
    const courseToInsert = {
        title: courseData.title,
        description: courseData.description,
        uploadedAt: courseData.uploadedAt,
        videoUrl: courseData.videoUrl,
        isActive: courseData.isActive ?? false,
        subject: courseData.subject || '',
        lecturer: courseData.lecturer || '',
    };

    const { data, error } = await supabase
        .from('course')
        .insert([courseToInsert]);

  if (error) {
    console.error("Supabase insert error detailed:", JSON.stringify(error, null, 2));
    throw new Error(error.message || "Unknown Supabase insert error");
}

    return data;
},
async  deleteCourse(id: string): Promise<boolean> {
  const { error } = await supabase
    .from('course')
    .delete()
    .eq('id', id)
  if (error) {
    if (error.message.includes("No rows found")) return false
    throw error
  }
  return true
}
}

