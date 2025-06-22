import { Request, Response } from "express";
import { videoService } from "../services/videoService";
import { CourseVideo } from "../models/CourseModel";

export class VideoController {
  
  // Get all videos by course ID
  async getVideosByCourseId(req: Request, res: Response): Promise<void> {
    const { course_id } = req.params;
    try {
      if (!course_id) {
        res.status(400).json({ message: 'Missing courseId param' });
        return;
      }
      const videos: CourseVideo[] = await videoService.getVideosByCourseId(course_id);
      res.status(200).json(videos);
    } catch (error: any) {
      console.error('Error fetching videos:', error);
      res.status(500).json({ error: error.message || 'Internal server error' });
    }
  }

  // Create new video
  async createVideo(req: Request, res: Response): Promise<void> {
    try {
    
      const videoData: CourseVideo = req.body;
      console.log('Creating video with data:', videoData.course_id);  
      const result = await videoService.createVideo(videoData);
      res.status(201).json({ message: 'Video created successfully', data: result });
    } catch (error: any) {
      console.error('Error creating video:', error);
      res.status(500).json({ error: error.message || 'Internal server error' });
    }
  }

  // Update existing video
  async updateVideo(req: Request, res: Response): Promise<void> {
    const { id } = req.params;
    try {
      if (!id) {
        res.status(400).json({ message: 'Missing video id param' });
        return;
      }

      const updatedData: Partial<CourseVideo> = req.body;
      const updatedVideo = await videoService.updateVideo(id, updatedData);
      res.status(200).json({ message: 'Video updated successfully', data: updatedVideo });
    } catch (error: any) {
      console.error('Error updating video:', error);
      res.status(500).json({ error: error.message || 'Internal server error' });
    }
  }

  // Delete video
  async deleteVideo(req: Request, res: Response): Promise<void> {
    const { id } = req.params;
    try {
      if (!id) {
        res.status(400).json({ message: 'Missing video id param' });
        return;
      }

      const success = await videoService.deleteVideo(id);
      if (!success) {
        res.status(404).json({ error: 'Video not found' });
        return;
      }

      res.status(200).json({ message: 'Video deleted successfully' });
    } catch (error: any) {
      console.error('Error deleting video:', error);
      res.status(500).json({ error: error.message || 'Internal server error' });
    }
  }
}
