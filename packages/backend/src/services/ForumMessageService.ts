import { Forum } from '../models/ForumModel';
import { supabase } from '../config/supabaseConfig';
import { ForumMessage } from '../models/ForumMessage';

export class ForumMessageService {
  private readonly tableName = 'forumMessages';

  async addForumMessage(
    message: Omit<ForumMessage, 'id' | 'sent_at' | 'updated_at'>
  ): Promise<ForumMessage> {
    const { data, error } = await supabase
      .from(this.tableName)
      .insert([message])
      .select()
      .single();

    console.log("insert message result", { data, error });

    if (error) throw error;

    // עדכון פורום עם השולח האחרון
    const { error: forumError } = await supabase
      .from("forum")
      .update({
        updated_at: new Date().toISOString(),
        last_message_time: new Date().toISOString(),
        last_message_sender_id: message.sender_id,
      })
      .eq("id", message.forum_id);
    if (forumError) throw forumError;

    // אפס את was_opened לכל מי שצפה
    const { error: viewUpdateError } = await supabase
      .from("forumView")
      .update({ was_opened: false })
      .eq("forum_id", message.forum_id)
      .neq("user_id", message.sender_id);


    if (viewUpdateError) throw viewUpdateError;

    return data;
  }

  async deleteForumMessage(id: string): Promise<void> {
    const { error } = await supabase
      .from(this.tableName)
      .delete()
      .eq("id", id);
    if (error) throw error;
  }

  async getAllForumMessagesByForumId(forumId: string): Promise<ForumMessage[] | null> {
    const { data, error } = await supabase
      .from(this.tableName)
      .select("*")
      .eq("forum_id", forumId);
    if (error) throw error;
    return data || null;
  }

  async getForumMessagesById(id: string): Promise<ForumMessage | null> {
    const { data, error } = await supabase
      .from(this.tableName)
      .select("*")
      .eq("id", id)
      .single();
    if (error) throw error;
    return data || null;
  }

  async updateForumMessage(id: string, updates: Partial<ForumMessage>): Promise<ForumMessage> {
    const { data, error } = await supabase
      .from(this.tableName)
      .update(updates)
      .eq("id", id)
      .select()
      .single();
    if (error) throw error;
    return data;
  }
}

export const forumMessageService = new ForumMessageService();
