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
    firstName: "Yafit",
    lastName: "Bar Shaul",
    email: "yafit@example.com",
    role: "student",
    phone: "0501234567",
    isActive: true,
  },
]
