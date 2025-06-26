export interface User {
   id: string
  firstName: string
  lastName: string
  email: string
  password: string       
  phone?: string
  role: 'student',
  createdAt: Date
}

export let users: User[] = [
]