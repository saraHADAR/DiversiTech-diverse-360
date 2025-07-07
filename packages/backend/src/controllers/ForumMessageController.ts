import { Request, Response } from 'express';
import { forumMessageService } from '../services/ForumMessageService';
import { io } from '../index';
export const addForumMessage = async (req: Request, res: Response) => {
  try {
    const forumMessage = await forumMessageService.addForumMessage(req.body);
    res.status(201).json(forumMessage);
    io.to(forumMessage.forum_id).emit("newMessage", forumMessage);

  } catch (error) {
    res.status(500).json({ error: 'Failed to add forum message' });
  }
};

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
