import { Forum, ForumPermissions } from '../models/ForumModel';
import { supabase } from '../config/supabaseConfig';
import { log } from 'console';

export class ForumService {
  private readonly tableName = 'forum';

  async getAllForumsSortedByActivity(): Promise<Forum[]> {
    const { data, error } = await supabase
      .from(this.tableName)
      .select('*')
      .order('updated_at', { ascending: false });
    console.log(data);
    console.log(error)
    if (error) throw error;
    return data || [];

  }

async addForum(forum: Omit<Forum, 'id' | 'created_at' | 'updated_at'>): Promise<Forum> {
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


  async updateForumPermissions(id: string, updates: Partial<Forum>): Promise<Forum> {
    const { data, error } = await supabase
      .from(this.tableName)
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  }
  async getForumById(id: string): Promise<Forum | null> {
    const { data, error } = await supabase
      .from(this.tableName)
      .select('*')
      .eq('id', id)
      .single();

    if (error && error.code !== 'PGRST116') throw error;
    return data || null;
  }
}



export const forumService = new ForumService();
