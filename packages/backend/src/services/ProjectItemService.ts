import { Project } from '../models/ProjectItemModel'; // נגדיר טיפוס בנפרד אם צריך
import { supabase } from '../config/supabaseConfig';

const tableName = 'projectitems';

export const ProjectService ={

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
    const { data: existing, error: fetchError } = await supabase
      .from('tableName')
      .select()
      .eq('id', id)
      .maybeSingle();

    if (fetchError) {
      console.error('❌ שגיאה באחזור הפרויקט:', fetchError);
      throw fetchError;
    }

    if (!existing) {
      throw new Error("פרויקט עם מזהה ${id} לא נמצא");
    }

    const { data, error } = await supabase
      .from('projectitems')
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

    const projectToInsert = {
      title: projectData.title,
      description: projectData.description,
      linkUrl: projectData.linkUrl,
      imageUrl: projectData.imageUrl,
      isActive: projectData.isActive,
    };

    const { data, error } = await supabase
      .from('projectitems')
      .insert([projectToInsert]);
    console.log('projectitems:', projectToInsert);
    if (error) {
      console.error("Supabase insert error detailed:", JSON.stringify(error, null, 2));
      throw new Error(error.message || "Unknown Supabase insert error");
    }

    return data;
  }
}