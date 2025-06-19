import { Project } from '../models/ProjectItemModel';
import { supabase } from '../config/supabaseConfig';
import { z } from 'zod';

const tableName = 'projectitems';

// סכמת ולידציה ליצירת פרויקט חדש
const ProjectSchema = z.object({
  title: z.string().min(1, "כותרת נדרשת"),
  description: z.string().optional(),
  linkUrl: z.string().url("כתובת לא חוקית").optional(),
  imageUrl: z.string().url("קישור לתמונה לא חוקי").optional(),
  isActive: z.boolean(),
});

// סכמת ולידציה לעדכון פרויקט (שדות חלקיים)
const ProjectUpdateSchema = ProjectSchema.partial();

export const ProjectService = {

  async getAllProjects(): Promise<Project[]> {
    try {
      const { data, error } = await supabase
        .from(tableName)
        .select('*')
        .order('created_at', { ascending: true });

      if (error) {
        console.error('Database error fetching projects:', error);
        throw new Error('Failed to fetch projects');
      }

      return data || [];
    } catch (error) {
      console.error('Error in getAllProjects:', error);
      throw error;
    }
  },

  async deleteProjectById(id: string): Promise<void> {
    try {
      const { error } = await supabase
        .from(tableName)
        .delete()
        .eq('id', id);

      if (error) {
        console.error('Database error deleting project:', error);
        throw new Error('Failed to delete project');
      }
    } catch (error) {
      console.error('Error in deleteProjectById:', error);
      throw error;
    }
  },

  async updateProject(id: string, updatedData: Partial<Project>): Promise<Project[]> {
    // ✅ ולידציה
    const validation = ProjectUpdateSchema.safeParse(updatedData);
    if (!validation.success) {
      console.error("❌ שגיאת ולידציה בעדכון:", validation.error.flatten().fieldErrors);
      throw new Error("נתונים לעדכון לא תקינים");
    }

    const { data: existing, error: fetchError } = await supabase
      .from(tableName)
      .select()
      .eq('id', id)
      .maybeSingle();

    if (fetchError) {
      console.error('❌ שגיאה באחזור הפרויקט:', fetchError);
      throw fetchError;
    }

    if (!existing) {
      throw new Error(`פרויקט עם מזהה ${id} לא נמצא`);
    }

    const { data, error } = await supabase
      .from(tableName)
      .update(updatedData)
      .eq('id', id)
      .select();

    if (error) {
      console.error('❌ שגיאה בעדכון הפרויקט:', error);
      throw error;
    }

    console.log('✅ עדכון פרויקט:', data);
    return data as Project[];
  },

  async createProject(projectData: Project) {
    // ✅ ולידציה
    const validation = ProjectSchema.safeParse(projectData);
    if (!validation.success) {
      console.error("❌ שגיאת ולידציה ביצירה:", validation.error.flatten().fieldErrors);
      throw new Error("נתונים ליצירת פרויקט לא תקינים");
    }

    const projectToInsert = validation.data;

    const { data, error } = await supabase
      .from(tableName)
      .insert([projectToInsert]);

    console.log('projectitems:', projectToInsert);

    if (error) {
      console.error("Supabase insert error detailed:", JSON.stringify(error, null, 2));
      throw new Error(error.message || "Unknown Supabase insert error");
    }

    return data;
  },
};
