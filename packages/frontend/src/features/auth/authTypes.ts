
export interface SignUpFormValues {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  phone?: string;
  role: 'student' | 'manager';
  group?: string;
}

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  role: 'student' | 'manager';
  group?: string;
  createdAt: string;
  isActive: boolean;
}
