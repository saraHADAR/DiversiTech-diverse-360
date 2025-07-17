
import { supabase } from '../config/supabaseConfig';
import { ForumMessage } from '../models/ForumMessage';
import { uploadFileToBucket } from './uploadService';

export class ForumMessageService {

  private readonly tableName = 'forumMessages';

  //Adds a new forum message.
  async addForumMessage(
    message: Omit<ForumMessage, 'id' | 'created_at' | 'updated_at'>
  ): Promise<ForumMessage> {
    const { data, error } = await supabase
      .from(this.tableName)
      .insert([message])
      .select()
      .single();

    console.log("insert message result", { data, error });



    if (error) throw error;

    // Update forum with the latest sender
    const { error: forumError } = await supabase
      .from("forum")
      .update({
        updated_at: new Date().toISOString(),
        last_message_time: new Date().toISOString(),
        last_message_sender_id: message.sender_id,
      })
      .eq("id", message.forum_id);
    if (forumError) throw forumError;

    // Reset was_opened for all who viewed
    const { error: viewUpdateError } = await supabase
      .from("forumView")
      .update({ was_opened: false })
      .eq("forum_id", message.forum_id)
      .neq("user_id", message.sender_id);

    if (viewUpdateError) throw viewUpdateError;


    return data;
  }

  //Deletes a forum message by its ID.
  async deleteForumMessage(id: string): Promise<void> {
    const { error } = await supabase
      .from(this.tableName)
      .delete()
      .eq("id", id);
    if (error) throw error;
  }

  // Retrieves all forum messages by forum ID.
  async getAllForumMessagesByForumId(forumId: string): Promise<ForumMessage[] | null> {
    const { data, error } = await supabase
      .from(this.tableName)
      .select("*")
      .eq("forum_id", forumId);
    if (error) throw error;
    return data || null;
  }

  // Retrieves a forum message by its ID.
  async getForumMessagesById(id: string): Promise<ForumMessage | null> {
    const { data, error } = await supabase
      .from(this.tableName)
      .select("*")
      .eq("id", id)
      .single();
    if (error) throw error;
    return data || null;
  }

  // Updates a forum message by its ID.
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

  async uploadAudioToSupabase(buffer: Buffer, originalName: string): Promise<string> {
    
  return await uploadFileToBucket('forum-message-audio', buffer, originalName);
}

  // async uploadAudioToSupabase(buffer: Buffer, originalName: string): Promise<string> {
  //   const fileExt = originalName.split('.').pop();
  //   const filePath = `recordings/${Date.now()}.${fileExt}`;
  //   const { error } = await supabase.storage
  //     .from('forum-message-audio')
  //     .upload(filePath, buffer, {
  //       contentType: 'audio/mpeg',
  //     });

  //   if (error) throw error;
  //   return filePath;
  // }

}

export const forumMessageService = new ForumMessageService();

