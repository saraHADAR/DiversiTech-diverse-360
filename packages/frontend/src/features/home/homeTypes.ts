export interface InfoItem {
  id:string;
  created_at?: string; // שדה תאריך אוטומטי
  updated_at?:string; 
  title: string;
  description:string;
  imageURL: string;
  referenceLinkURL: string;
}

export interface ProjectItem {
  id:string;
  created_at?: string; // שדה תאריך אוטומטי
  updated_at?:string;
  projectName: string;
  imageURL: string;
  referenceLinkURL: string;
}


// export interface InfoItem {
//   title: string;
//   image: string;
//   link: string;
// }


// export interface ProjectItem {
//   title: string;
//   image: string;
//   link: string;
// }


