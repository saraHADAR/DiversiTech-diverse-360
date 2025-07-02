import { Forum, ForumPermissions } from '../models/ForumModel';
import { supabase } from '../config/supabaseConfig';
import { log } from 'console';

export class ForumService {
  private readonly tableName = 'forum';

   async getAllForumsSortedByActivity(limit: number, offset: number): Promise<{ data: Forum[]; total: number }> {
  const { data, count, error } = await supabase
    .from(this.tableName)
    .select('*', { count: 'exact' }) // חשוב! זה מחזיר גם את total
    .order('updated_at', { ascending: false })
    .range(offset, offset + limit - 1);

  if (error) throw error;

  return {
    data: data || [],
    total: count ?? 0,
  };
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

  if (error) {
    console.error('Supabase delete error:', error);
    throw error;
  }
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
    console.log(data, error);
    if (error) throw error;
    return data;
  }
  async markForumAsViewed(forum_id: string, user_id: string) {
    const { error } = await supabase
      .from("forumView")
      .upsert([{ forum_id, user_id, viewed_at: new Date().toISOString() }], {
        onConflict: "forum_id,user_id",
      });

    if (error) throw error;
  }

  async getViewedForumsByUser(user_id: string) {
    const { data, error } = await supabase
      .from("forumView")
      .select("forum_id")
      .eq("user_id", user_id);

    if (error) throw error;
    return data?.map(view => view.forum_id) || [];
  }
}
export const forumService = new ForumService();
