import { v4 as uuidv4 } from 'uuid';
import { Job } from "../models/JobModel";
import { supabase } from '../config/supabaseConfig';

export const jobService = {
    async getAllJobs(): Promise<Job[]> {
        const { data, error } = await supabase
            .from("job")
            .select("*");

        if (error) {
            console.error("Error fetching all jobs:", error);
            throw error;
        }
        return data as Job[];
    },
    async getJobsByTitle(title: string): Promise<Job | null> {
        const { data, error } = await supabase
            .from('job').select('*').ilike('title', title)

        if (error) {
            if (error.message.includes("No rows found")) return null
            throw error
        }

        if (!data || data.length === 0) return null
        return data[0] as Job
    },

    async getJobsByLocation(location: string): Promise<Job[]> {
        const { data, error } = await supabase
            .from('job')
            .select('*')
            .ilike('location', `%${location}%`);

        if (error) {
            console.error('Error fetching jobs by location:', error);
            throw error;
        }

        return data as Job[];
    },
    async getJobById(id: string): Promise<Job | null> {
        const { data, error } = await supabase
            .from('job')
            .select('*')
            .eq('id', id)
            .single();

        if (error) {
            console.error('Error fetching job by ID:', error);
            throw error;
        }

        return data as Job || null;
    },
    async updateJob(id: string, updatedData: Partial<Job>): Promise<Job[]> {
        const { data: existing, error: fetchError } = await supabase
            .from('job')
            .select()
            .eq('id', id)
            .maybeSingle();

        if (fetchError) {
            console.error('error ❌', fetchError);
            throw fetchError;
        }

        if (!existing) {
            throw new Error(`משרה עם מזהה ${id} לא נמצא`);
        }

        const { data, error } = await supabase
            .from('job')
            .update(updatedData)
            .eq('id', id)
            .select();

        if (error) {
            console.error('❌ שגיאה בעדכון המשרה:', error);
            throw error;
        }

        console.log('✅ עדכון המשרה:', data);
        return data as Job[];
    },
    async createJob(JobData: Job) {
        const { title, description, created_at ,requirements,location,is_active} = JobData;
        const id = uuidv4();
        const { data, error } = await supabase
            .from('job')
            .insert([
                {
                    id,
                    title,
                    description,
                    created_at,
                    requirements,
                    location,
                    is_active: false // Assuming isActive defaults to true
                }
            ]);

        if (error) {
            throw new Error(error.message);
        }

        return data;
    },

    async deleteJob(id: string): Promise<boolean> {
      const { error } = await supabase.from("job").delete().eq("id", id);
       if (error) {
        if (error.message.includes("No rows found")) return false;
       throw error;
      }
      return true;
    },

  };