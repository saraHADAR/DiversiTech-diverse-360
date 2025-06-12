export interface User {
  id: number
  firstName: string
  lastName: string
  email: string
  role: "student" | "manager"
  phone?: string
  isActive: boolean
}

export let users: User[] = [
  {
    id: 1,
    firstName: "Dina",
    lastName: "Cohen",
    email: "dina@example.com",
    role: "student",
    phone: "0501234567",
    isActive: true,
  },
]
