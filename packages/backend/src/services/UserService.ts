import { User, users } from "../models/UserModel"

export const userService = {
  getAllUsers(): User[] {
    return users
  },

  getUserById(id: number): User | undefined {
    return users.find(u => u.id === id)
  },

  createUser(newUser: Omit<User, "id">): User {
    const id = users.length ? users[users.length - 1].id + 1 : 1
    const user: User = { id, ...newUser }
    users.push(user)
    return user
  },

  updateUser(id: number, updates: Partial<Omit<User, "id">>): User | null {
    const userIndex = users.findIndex(u => u.id === id)
    if (userIndex === -1) return null
    users[userIndex] = { ...users[userIndex], ...updates }
    return users[userIndex]
  },

  deleteUser(id: number): boolean {
    const index = users.findIndex(u => u.id === id)
    if (index === -1) return false
    users.splice(index, 1)
    return true
  },
}
