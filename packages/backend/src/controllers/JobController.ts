import { Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { supabase } from '../config/supabaseConfig';
import { Job } from '../models/JobModel';

//יצירת משרה חדשה
export const createJob = async (req: Request, res: Response) => {
    const { title, description, location, requirements } = req.body;
    const id = uuidv4();
    const newJob = {
      id,
      title,
      description,
      location,
      requirements,
      created_at: new Date(),
      is_active: true,
    };
  
    const { data, error } = await supabase.from('jobs').insert([newJob]);
  
    if (error) {
      console.error('שגיאה ביצירת משרה:', error);
      return res.status(500).json({ error: 'Error creating job', details: error.message });
    }
  
    res.status(201).json(data?.[0]);
  };
  
  
  export const getJobs = async (_req: Request, res: Response) => {
    const { data, error } = await supabase.from('jobs').select('*').order('created_at', { ascending: false });
  
    if (error) {
      return res.status(500).json({ error: 'Error fetching jobs', details: error.message });
    }
  
    res.json(data);
  };
  
  // שליפת משרה לפי ID
  export const getJobById = async (req: Request, res: Response) => {
    const { id } = req.params;
  
    const { data, error } = await supabase.from('jobs').select('*').eq('id', id).single();
  
    if (error) {
      return res.status(404).json({ error: 'Job not found', details: error.message });
    }
  
    res.json(data);
  };
  
  // עדכון משרה
  export const updateJob = async (req: Request, res: Response) => {
    const { id } = req.params;
    const updatedData = req.body as Partial<Job>;
  
    const { data, error } = await supabase.from('jobs').update(updatedData).eq('id', id).select();
  
    if (error) {
      return res.status(500).json({ error: 'Error updating job', details: error.message });
    }
  
    if (!data || data.length === 0) {
      return res.status(404).json({ error: 'Job not found' });
    }
  
    res.json(data[0]);
  };
  
  // מחיקת משרה
  export const deleteJob = async (req: Request, res: Response) => {
    const { id } = req.params;
  
    const { data, error } = await supabase.from('jobs').delete().eq('id', id).select();
  
    if (error) {
      return res.status(500).json({ error: 'Error deleting job', details: error.message });
    }
  
    if (!data || data.length === 0) {
      return res.status(404).json({ error: 'Job not found' });
    }
  
    res.status(204).send();
  };
  


