import { Request, Response } from "express"
import { userService } from "../services/UserService"

export class UserController {
  async getAllUsers(req: Request, res: Response) {
    try {
      const users = await userService.getAllUsers()
      res.json({ success: true, data: users })
    } catch (error: unknown) {
      if (error instanceof Error) {
        res.status(500).json({ success: false, message: error.message })
      } else {
        res.status(500).json({ success: false, message: 'Unknown error' })
      }
    }
  }

  async getUserById(req: Request, res: Response) {
    try {
      const id = Number(req.params.id)
      const user = await userService.getUserById(id)
      if (!user) return res.status(404).json({ success: false, message: "User not found" })
      res.json({ success: true, data: user })
    } catch (error: unknown) {
      if (error instanceof Error) {
        res.status(500).json({ success: false, message: error.message })
      } else {
        res.status(500).json({ success: false, message: 'Unknown error' })
      }
    }

  }

  async createUser(req: Request, res: Response) {
    console.log("📥 Received POST request:", req.body)

    try {
      const newUser = await userService.createUser(req.body)
      res.status(201).json({ success: true, data: newUser })
    } catch (error: unknown) {
      if (error instanceof Error) {
        res.status(500).json({ success: false, message: error.message })
      } else {
        res.status(500).json({ success: false, message: 'Unknown error' })
      }
    }

  }

  async updateUser(req: Request, res: Response) {
    try {
      const id = Number(req.params.id)
      const updatedUser = await userService.updateUser(id, req.body)
      if (!updatedUser) return res.status(404).json({ success: false, message: "User not found" })
      res.json({ success: true, data: updatedUser })
    } catch (error: unknown) {
      if (error instanceof Error) {
        res.status(500).json({ success: false, message: error.message })
      } else {
        res.status(500).json({ success: false, message: 'Unknown error' })
      }
    }

  }

  async deleteUser(req: Request, res: Response) {
    try {
      const id = Number(req.params.id)
      const success = await userService.deleteUser(id)
      if (!success) return res.status(404).json({ success: false, message: "User not found" })
      res.json({ success: true, message: "User deleted" })
    } catch (error: unknown) {
      if (error instanceof Error) {
        res.status(500).json({ success: false, message: error.message })
      } else {
        res.status(500).json({ success: false, message: 'Unknown error' })
      }
    }

  }
}

export const userController = new UserController()
