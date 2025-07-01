import { Forum } from '../models/ForumModel';
import { supabase } from '../config/supabaseConfig';

export class ForumMessageService {
  // private readonly tableName = 'forum messages';
private readonly tableName = 'forumMessages';


  async addForumMessage(forum: Omit<Forum, 'id' | 'created_at' | 'updated_at'>): Promise<Forum> {
    const { data, error } = await supabase
      .from(this.tableName)
      .insert([forum])
      .select()
      .single();
    if (error) throw error;
    return data;
  }

  async deleteForumMessage(id: string): Promise<void> {
    const { error } = await supabase
      .from(this.tableName)
      .delete()
      .eq('id', id);
    if (error) throw error;
  }

  async getAllForumMessagesByForumId(forumId: string): Promise<Forum[] | null> {
    const { data, error } = await supabase
      .from(this.tableName)
      .select('*')
      .eq('forum_id', forumId); // ודא ששדה כזה קיים
    if (error) throw error;
    return data || null;
  }

  async getForumMessagesById(id: string): Promise<Forum | null> {
    const { data, error } = await supabase
      .from(this.tableName)
      .select('*')
      .eq('id', id)
      .single();
    if (error) throw error;
    return data || null;
  }

  async updateForumMessage(id: string, updates: Partial<Forum>): Promise<Forum> {
    const { data, error } = await supabase
      .from(this.tableName)
      .update(updates)
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    return data;
  }
}

export const forumMessageService = new ForumMessageService();
