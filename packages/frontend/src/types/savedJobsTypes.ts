import { Job } from './jobsTypes';

export interface SavedJob {
  id: string;
  jobId: string;
  userId: string;
  saved_At: Date;
  job: Job; 
}

export interface SavedJobsContextType {
  savedJobs: SavedJob[];
  saveJob: (job: Job) => void;
  unsaveJob: (jobId: string) => void;
  isJobSaved: (jobId: string) => boolean;
  loading: boolean;
}