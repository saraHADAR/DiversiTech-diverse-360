export type ForumPermissions = {
  isPublic: boolean;
  allowedUserIds: string[];
  academicCycleId: string;  
};
export interface Message {
  id: string;
  content: string;
  createdAt: string;
  sender: {
    id: string;
    name: string;
  };
}
export interface Forum {
  id: string;
  title: string;
  description: string;
  created_by_user_id: string;
  created_at: string; 
  updated_at: string;
  Forum_Permissions: ForumPermissions;
  messages?: Message[];
  wasOpened?: boolean;
};
export interface ForumView {
  forum_id: string;
  user_id: string;
  viewed_at: string;
}
