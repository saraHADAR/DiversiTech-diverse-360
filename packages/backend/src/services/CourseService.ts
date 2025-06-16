import { supabase } from '../config/supabaseConfig';
import { Course } from "../models/CourseModel"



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
        const { title, description, uploadedAt, videoUrl } = courseData;

        const { data, error } = await supabase
            .from('courses')
            .insert([
                {
                    title,
                    description,
                    upload_date: uploadedAt,
                    video_url: videoUrl,
                }
            ]);

        if (error) {
            throw new Error(error.message);
        }

        return data;
    }

}

