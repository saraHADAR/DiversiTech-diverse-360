import { Request, Response } from 'express';
import { forumService } from '../services/ForumService';


export const getAllForumsSortedByActivity = async (req: Request, res: Response) => {
  try {
    console.log('GET /api/forums hit');
    const forums = await forumService.getAllForumsSortedByActivity();
    res.json(forums);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch forums' });
  }
};

export const addForum = async (req: Request, res: Response) => {
  try {
    const forum = await forumService.addForum(req.body);
    res.status(201).json(forum);
  } catch (error) {
    res.status(500).json({ error: 'Failed to add forum' });
  }
};

export const deleteForum = async (req: Request, res: Response) => {
  try {
    await forumService.deleteForum(req.params.id);
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete forum' });
  }
};


export const getForumByExactTitle = async (req: Request, res: Response) => {
  const { title } = req.params;
  try {
    const forum = await forumService.getForumByExactTitle(title);
    if (!forum) {
      return res.status(404).json({ error: 'Forum not found' });
    }
    res.json(forum);
  } catch (error) {
    res.status(500).json({ error: 'Failed to get forum by title' });
  }
};


export const updateForumPermissions = async (req: Request, res: Response) => {
  const { id } = req.params;
  const updates = req.body; // מצפה לקבל את כל השדות לעדכון

  try {
    const updatedForum = await forumService.updateForumPermissions(id, updates);
    res.json(updatedForum);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update forum' });
  }

};
export const getForumById = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const forum = await forumService.getForumById(id);
    if (!forum) {
      return res.status(404).json({ error: 'Forum not found' });
    }
    res.json(forum);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch forum by ID' });
  }
};
