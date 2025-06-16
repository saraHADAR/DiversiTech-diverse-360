import { Forum, ForumPermissions } from '../models/ForumModel';
import { supabase } from '../config/supabaseConfig';
import { log } from 'console';

export class ForumService {
  private readonly tableName = 'forum';

  async getAllForumsSortedByActivity(): Promise<Forum[]> {
    const { data, error } = await supabase
      .from(this.tableName)
      .select('*')
      .order('created_at', { ascending: false });
      console.log(data);
      console.log(error)  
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
