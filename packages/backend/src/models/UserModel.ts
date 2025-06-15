export interface User {
  id: string
  firstName: string
  lastName: string
  email: string
  password: string         // הוספתי פה שדה סיסמה חובה
  phone?: string
  role: 'student' | 'manager'
  group?: string
  createdAt: Date
  isActive: boolean
}

export let users: User[] = [
]
