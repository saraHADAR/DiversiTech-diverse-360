import { Forum, ForumPermissions } from '../models/ForumModel';
import { supabase } from '../config/supabaseConfig';

export class ForumService {
  private readonly tableName = 'forums';

  async getAllForumsSortedByActivity(): Promise<Forum[]> {
    const { data, error } = await supabase
      .from(this.tableName)
      .select('*')
      .order('createdAt', { ascending: false });
    if (error) throw error;
    return data || [];
  }

  async addForum(forum: Omit<Forum, 'id'>): Promise<Forum> {
    const { data, error } = await supabase
      .from(this.tableName)
      .insert([forum])
      .select()
      .single();
    if (error) throw error;
    return data;
  }

  async deleteForum(id: string): Promise<void> {
    const { error } = await supabase
      .from(this.tableName)
      .delete()
      .eq('id', id);
    if (error) throw error;
  }


  async getForumByExactTitle(title: string): Promise<Forum | null> {
    const { data, error } = await supabase
      .from(this.tableName)
      .select('*')
      .eq('title', title)
      .single();

    if (error && error.code !== 'PGRST116') throw error;
    return data || null;
  }


  async updateForumPermissions(id: string, permissions: ForumPermissions): Promise<Forum> {
    const { data, error } = await supabase
      .from(this.tableName)
      .update({ permissions })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  }
}

export const forumService = new ForumService();
