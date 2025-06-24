export interface InfoItem {
  _id: string;
  created_at?: string; // שדה תאריך אוטומטי
  updated_at?: string;
  title: string;
  imageURL: string;
  referenceLinkURL: string;
    description?: string; 

}

export interface ProjectItem {
  _id: string; 
  created_at?: string; // שדה תאריך אוטומטי
  updated_at?: string;
  projectName: string;
  imageURL: string;
  referenceLinkURL: string;
      description?: string; 

}




