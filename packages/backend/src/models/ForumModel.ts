export type ForumPermissions = {
  isPublic: boolean;
  allowedUserIds: string[];
  academicCycleId: string;
};

// export type Forum = {
//   id: string;
//   title: string;
//   description: string;
//   createdByUserId: string;
//   createdAt: string;
//   updatedAt: string;
//   permissions: ForumPermissions;
// };
export interface Forum{
  id: string;
  title: string;
  description: string;
  created_by_user_id: string;
  created_at: string; // Supabase מחזיר תאריכים כמחרוזות ISO
  updated_at: string;
  Forum_Permissions: ForumPermissions;
};
