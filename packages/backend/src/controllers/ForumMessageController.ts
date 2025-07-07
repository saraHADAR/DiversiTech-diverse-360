import { Request, Response } from 'express';
import { forumMessageService } from '../services/ForumMessageService';
import { io } from '../index';import { uploadFile } from '../services/supabaseUploadIntoStorageService';
import iconv from 'iconv-lite';


// מחליף תווים בעייתיים בשם הקובץ כדי שלא יהיו ב־URL
function sanitizeFileNameForPath(filename: string): string {
  return filename.normalize("NFKD").replace(/[^a-zA-Z0-9.\-_]/g, "_");
}

/**
 * Controller for handling forum message operations.
 * This controller provides endpoints to add, delete, update, and retrieve forum messages.
*/
export const addForumMessage = async (req: Request, res: Response) => {
  try {
    const { forum_id, sender_id, content } = req.body;

    let file_url: string | null = null;
    let file_name: string | null = null;

    
if (req.file) {
  const file = req.file;

  // Decode name to UTF-8
  const decodedName = iconv.decode(Buffer.from(file.originalname, 'binary'), 'utf8');
  console.log("📁 שם מתוקן:", decodedName);

  file_name = decodedName;

  const cleanName = sanitizeFileNameForPath(decodedName);
  const filePath = `forum-files/${Date.now()}-${cleanName}`;
  const uploadResult = await uploadFile('forum-uploads', filePath, file.buffer, file.mimetype);

  file_url = `${process.env.SUPABASE_URL}/storage/v1/object/public/forum-uploads/${uploadResult.path}`;
}

    const newMessage = await forumMessageService.addForumMessage({
      forum_id,
      sender_id,
      content,
      file_url,
      file_name,
      sent_at: new Date().toISOString(),
    });

    res.status(201).json(newMessage);

  } catch (error) {
    console.error("❌ שגיאה בהעלאת הודעה:", error);
    res.status(500).json({ error: 'Failed to add forum message' });
  }
};
/**
 * Controller for handling forum message deletion.
 */
export const deleteForumMessage = async (req: Request, res: Response) => {
  try {
    const deletedMessage = await forumMessageService.getForumMessagesById(req.params.id); // קח את ההודעה לפני המחיקה
    await forumMessageService.deleteForumMessage(req.params.id);

    if (deletedMessage) {
      io.to(deletedMessage.forum_id).emit("messageDeleted", { id: deletedMessage.id });
    }

    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete forum message' });
  }
};

/**
 * Controller for retrieving all forum messages by forum ID.
 */
export const getAllForumMessagesByForumId = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const messages = await forumMessageService.getAllForumMessagesByForumId(id);
    if (!messages) {
      return res.status(404).json({ error: 'No messages found for this forum' });
    }
    res.json(messages);
  } catch (error) {
    res.status(500).json({ error: 'Failed to get messages by forum ID' });
  }
};

/**
 * Controller for retrieving a forum message by ID.
 */
export const getForumMessagesById = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const forum = await forumMessageService.getForumMessagesById(id);
    if (!forum) {
      return res.status(404).json({ error: 'Forum message not found' });
    }
    res.json(forum);
  } catch (error) {
    res.status(500).json({ error: 'Failed to get forum message by ID' });
  }
};

/**
 * Controller for updating a forum message by ID.
 */
export const updateForumMessage = async (req: Request, res: Response) => {
  const { id } = req.params;
  const updates = req.body;

  try {
    const updatedForum = await forumMessageService.updateForumMessage(id, updates);
    res.json(updatedForum);

    if (updatedForum?.forum_id) {
      io.to(updatedForum.forum_id).emit("messageUpdated", updatedForum);
    }
  } catch (error) {
    res.status(500).json({ error: 'Failed to update forum message' });
  }
};
