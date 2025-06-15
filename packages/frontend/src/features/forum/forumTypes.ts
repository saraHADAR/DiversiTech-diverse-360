export type ForumPermissions = {
  isPublic: boolean;
  allowedUserIds: string[]; // מזהי משתמשים מורשים
  academicCycleId: string;  // מחזור לימודים
};
export interface Forum{
  id: string;
  title: string;
  description: string;
  createdByUserId: string;
  createdAt: string; // Supabase מחזיר תאריכים כמחרוזות ISO
  updatedAt: string;
  permissions: ForumPermissions;
};
