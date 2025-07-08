export interface SignUpFormValues {
  first_name: string;
  last_name: string;
  // id: string;
  email: string;
  password: string;
  phone: string;
  // role: 'student' ;
  // group?: string;
}

export interface LogInValues{
  userName:string;
  password:string;
}

export interface User {
  
  id: string;
  first_name: string;
  last_name: string;
  password: string;     
  email: string;
  phone?: string;
  role: 'student' | 'manager';
  created_at: Date;
  displayName?: string;
}
// authTypes.ts

export interface AuthUser {
  uid: string;
  email: string;
  displayName: string;
}
