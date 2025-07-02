// import { Course } from "../models/CourseModel";
// import { supabase } from '../config/supabaseConfig';

// export const courseService = {

//     async getAllCourses(): Promise<Course[]> {
//         const { data, error } = await supabase
//             .from("course")
//             .select("*");

//         if (error) {
//             console.error("Error fetching all courses:", error);
//             throw error;
//         }
//         return data as Course[];
//     },
//     async getCourseByName(title: string): Promise<Course | null> {
//         const { data, error } = await supabase
//             .from('course').select('*').ilike('title', title)

//         if (error) {
//             if (error.message.includes("No rows found")) return null
//             throw error
//         }

//         if (!data || data.length === 0) return null
//         return data[0] as Course
//     },


//     async getCoursesBySubject(subject: string): Promise<Course[]> {
//         const { data, error } = await supabase
//             .from('course').select('*').ilike('subject', `${subject}`)

//         if (error) {
//             console.error('Error fetching courses by subject:', error)
//             throw error
//         }

//         return data as Course[] || []
//     },
//     async getCoursesByCategory(category: string): Promise<Course[]> {
//         const { data, error } = await supabase
//             .from("course")
//             .select("*")
//             .eq("category", category);

//         if (error) {
//             console.error("Supabase error:", error);
//             throw error;
//         }

//         return data as Course[];
//     },


//     async getCoursesByLecturer(lecturer: string): Promise<Course[]> {
//         const { data, error } = await supabase
//             .from("course")
//             .select("*")
//             .eq("lecturer", lecturer);

//         if (error) {
//             console.error("Supabase error:", error);
//             throw error;
//         }

//         return data as Course[];
//     },
//     async updateCourse(id: string, updatedData: Partial<Course>): Promise<Course[]> {
//         const { data: existing, error: fetchError } = await supabase
//             .from('course')
//             .select()
//             .eq('id', id)
//             .maybeSingle();

//         if (fetchError) {
//             console.error('❌ שגיאה באחזור הקורס:', fetchError);
//             throw fetchError;
//         }

//         if (!existing) {
//             throw new Error(`קורס עם מזהה ${id} לא נמצא`);
//         }

//         const { data, error } = await supabase
//             .from('course')
//             .update(updatedData)
//             .eq('id', id)
//             .select();

//         if (error) {
//             console.error('❌ שגיאה בעדכון הקורס:', error);
//             throw error;
//         }

//         console.log('✅ עדכון קורס:', data);
//         return data as Course[];
//     },
//     async createCourse(courseData: Course) {
//     const courseToInsert = {
//         title: courseData.title,
//         description: courseData.description,
//         uploadedAt: courseData.uploadedAt,
//         videoUrl: courseData.videoUrl,
//         isActive: courseData.isActive ?? false,
//         subject: courseData.subject || '',
//         lecturer: courseData.lecturer || '',
//     };
// import { videoService } from "./videoService";

// export const courseService = {
//   async getAllCourses(): Promise<Course[]> {
//     const { data, error } = await supabase.from("course").select("*");
//     if (error) throw error;
//     return data as Course[];
//   },

//   async getCourseByName(title: string): Promise<Course | null> {
//     const { data, error } = await supabase
//       .from('course')
//       .select('*')
//       .ilike('title', title);
//     if (error) throw error;
//     return data?.[0] || null;
//   },

//   async getCoursesBySubject(subject: string): Promise<Course[]> {
//     const { data, error } = await supabase
//       .from('course')
//       .select('*')
//       .ilike('subject', `${subject}`);
//     if (error) throw error;
//     return data as Course[];
//   },

//   async getCoursesByCategory(category: string): Promise<Course[]> {
//     const { data, error } = await supabase
//       .from("course")
//       .select("*")
//       .eq("category", category);
//     if (error) throw error;
//     return data as Course[];
//   },

//   async getCoursesByLecturer(lecturer: string): Promise<Course[]> {
//     const { data, error } = await supabase
//       .from("course")
//       .select("*")
//       .eq("lecturer", lecturer);
//     if (error) throw error;
//     return data as Course[];
//   },

//   async createCourse(courseData: Course): Promise<Course[]> {
//     const { data, error } = await supabase
//       .from('course')
//       .insert([courseData])
//       .select();
//     if (error) throw error;
//     return data as Course[];
//   },

//   async updateCourse(id: string, updatedData: Partial<Course>): Promise<Course> {
//     const { data, error } = await supabase
//       .from('course')
//       .update(updatedData)
//       .eq('id', id)
//       .select('*');
//     if (error) throw error;
//     if (!data || data.length === 0) throw new Error('Update failed - no data returned');
//     return data[0] as Course;
//   },

//   async deleteCourse(id: string): Promise<boolean> {
//     // קודם מחיקה של הוידאוים
//     await videoService.deleteVideosByCourseId(id);

//     // אחר כך מחיקת הקורס עצמו
//     const { error } = await supabase
//       .from('course')
//       .delete()
//       .eq('id', id);
//     if (error) throw error;
//     return true;

// }


import { Course } from "../models/CourseModel";
import { supabase } from '../config/supabaseConfig';
import { videoService } from "./videoService";

export const courseService = {
  async getAllCourses(): Promise<Course[]> {
    const { data, error } = await supabase.from("course").select("*");
    if (error) throw error;
    return data as Course[];
  },

  async getCourseByName(title: string): Promise<Course | null> {
    const { data, error } = await supabase
      .from('course')
      .select('*')
      .ilike('title', title);
    if (error) throw error;
    return data?.[0] || null;
  },

  async getCoursesBySubject(subject: string): Promise<Course[]> {
    const { data, error } = await supabase
      .from('course')
      .select('*')
      // .ilike('subject', ${subject});
      .ilike('subject', `${subject}`);
    if (error) throw error;
    return data as Course[];
  },

  async getCoursesByCategory(category: string): Promise<Course[]> {
    const { data, error } = await supabase
      .from("course")
      .select("*")
      .eq("category", category);
    if (error) throw error;
    return data as Course[];
  },

  async getCoursesByLecturer(lecturer: string): Promise<Course[]> {
    const { data, error } = await supabase
      .from("course")
      .select("*")
      .eq("lecturer", lecturer);
    if (error) throw error;
    return data as Course[];
  },

  async createCourse(courseData: Course): Promise<Course[]> {
    const { data, error } = await supabase
      .from('course')
      .insert([courseData])
      .select();
    if (error) throw error;
    return data as Course[];
  },

  async updateCourse(id: string, updatedData: Partial<Course>): Promise<Course> {
    const { data, error } = await supabase
      .from('course')
      .update(updatedData)
      .eq('id', id)
      .select('*');
    if (error) throw error;
    if (!data || data.length === 0) throw new Error('Update failed - no data returned');
    return data[0] as Course;
  },

  async deleteCourse(id: string): Promise<boolean> {
    // קודם מחיקה של הוידאוים
    await videoService.deleteVideosByCourseId(id);

    // אחר כך מחיקת הקורס עצמו
    const { error } = await supabase
      .from('course')
      .delete()
      .eq('id', id);
    if (error) throw error;
    return true;
  }
};