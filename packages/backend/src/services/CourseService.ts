import { createClient } from '@supabase/supabase-js'
import { Course } from "../models/CourseModel"
const supabaseUrl = process.env.SUPABASE_URL as string
const supabaseKey = process.env.SUPABASE_ANON_KEY as string
const supabase = createClient(supabaseUrl, supabaseKey)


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
            .from('course').select('*').ilike('subject', `${ subject }`)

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
    }
}