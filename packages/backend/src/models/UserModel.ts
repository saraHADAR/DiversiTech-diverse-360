// export interface User {
//    id: string
//   firstName: string
//   lastName: string
//   email: string
//   password: string       
//   phone?: string
//   role: 'student'|'manager',
//   createdAt: Date
// }

export let users: User[] = [
]
export interface User {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  role: 'student' | 'manager';
  created_at: string;
  password: string;
}