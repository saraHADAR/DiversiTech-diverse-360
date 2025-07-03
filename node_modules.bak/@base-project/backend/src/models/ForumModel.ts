export type ForumPermissions = {
  isPublic: boolean;
  allowedUserIds: string[];
  academicCycleId: string;
};

export interface Forum{
  id: string;
  title: string;
  description: string;
  created_by_user_id: string;
  created_at: string; 
  updated_at: string;
  Forum_Permissions: ForumPermissions;
};
