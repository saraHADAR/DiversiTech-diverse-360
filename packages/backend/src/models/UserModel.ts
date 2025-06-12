export interface User {
  id: string
  firstName: string
  lastName: string
  email: string
  phone?: string
  role: 'student' | 'manager'
  group?: string
  createdAt: Date
  isActive: boolean

}

export let users: User[] = [
  
]
