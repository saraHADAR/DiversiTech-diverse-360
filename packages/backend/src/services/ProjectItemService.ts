import { supabase } from '../config/supabaseConfig';
import { Project } from '../models/ProjectItemModel';
import { z } from 'zod';
import { v4 as uuid } from 'uuid';

const tableName = 'projectitems';

// סכמת ולידציה ליצירה (בלי imageUrl)
const ProjectSchema = z.object({
  title: z.string().min(1, "כותרת נדרשת"),
  description: z.string().optional(),
 linkUrl: z.string().url("כתובת לא חוקית").optional().nullable(),
  isActive: z.boolean(),
});

// סכמת ולידציה לעדכון
const ProjectUpdateSchema = ProjectSchema.partial();

export const ProjectService = {
  // קבלת כל הפרויקטים
  async getAllProjects(): Promise<Project[]> {
    const { data, error } = await supabase
      .from(tableName)
      .select('*')
      .order('createdAt', { ascending: true });

    if (error) {
      console.error('❌ שגיאה בשליפה:', error);
      throw new Error('שגיאה בשליפת פרויקטים');
    }

    return data || [];
  },

  // מחיקת פרויקט
  async deleteProjectById(id: string): Promise<void> {
    const { error } = await supabase
      .from(tableName)
      .delete()
      .eq('id', id);

    if (error) {
      console.error('❌ שגיאה במחיקה:', error);
      throw new Error('שגיאה במחיקת פרויקט');
    }
  },

  // עדכון פרויקט
  async updateProject(id: string, updatedData: Partial<Project>): Promise<Project[]> {
    const validation = ProjectUpdateSchema.safeParse(updatedData);
    if (!validation.success) {
      console.error("❌ שגיאת ולידציה בעדכון:", validation.error.flatten().fieldErrors);
      throw new Error("נתונים לעדכון לא תקינים");
    }

    const { data, error } = await supabase
      .from(tableName)
      .update(validation.data)
      .eq('id', id)
      .select();

    if (error) {
  console.error('❌ שגיאה בהכנסת פרויקט:', error);
  throw new Error(error.message); // כדי לראות את שגיאת Supabase האמיתית
}


    return data as Project[];
  },

  // יצירת פרויקט חדש עם קובץ תמונה בלבד
  async createProject(body: any, file?: Express.Multer.File): Promise<Project> {
    const validation = ProjectSchema.safeParse(body);
    if (!validation.success) {
      console.error('❌ שגיאת ולידציה:', validation.error.flatten().fieldErrors);
      throw new Error('נתונים לא תקינים');
    }

    const { title, description, linkUrl, isActive } = validation.data;

    let imageUrl = '';
    if (file) {
      const filePath = `images/${Date.now()}_${file.originalname}`;
      const { error: uploadError } = await supabase.storage
        .from('images')
        .upload(filePath, file.buffer, {
          contentType: file.mimetype,
          
        });
        console.log(`📤 מעלה קובץ: ${filePath}`);
      if (uploadError) {
        console.error('❌ שגיאה בהעלאת קובץ:', uploadError);
        throw new Error('שגיאה בהעלאת תמונה');
      }

      const { data: urlData } = supabase.storage.from('images').getPublicUrl(filePath);
      imageUrl = urlData.publicUrl;
    }

    const { data, error } = await supabase
      .from(tableName)
      .insert([{ id: uuid(), title, description, linkUrl, isActive, imageUrl }])
      .select();

    if (error) {
      console.error('❌ שגיאה בהכנסת פרויקט:', error);
      throw new Error('שגיאה בהכנסת פרויקט');
    }

    return data?.[0];
  }
};
