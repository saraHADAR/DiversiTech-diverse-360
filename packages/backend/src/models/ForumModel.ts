export type ForumPermissions = {
  isPublic: boolean;
  allowedUserIds: string[];
  academicCycleId: string;
};

export type Forum = {
  id: string;
  title: string;
  description: string;
  createdByUserId: string;
  createdAt: string;
  updatedAt: string;
  permissions: ForumPermissions;
};
