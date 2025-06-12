import { Request, Response } from "express"
import { userService } from "../services/UserService"

export class UserController {
  getAllUsers(req: Request, res: Response) {
    const allUsers = userService.getAllUsers()
    res.json({ success: true, data: allUsers })
  }

  getUserById(req: Request, res: Response) {
    const id = Number(req.params.id)
    const user = userService.getUserById(id)
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" })
    }
    res.json({ success: true, data: user })
  }

  createUser(req: Request, res: Response) {
    const newUser = userService.createUser(req.body)
    res.status(201).json({ success: true, data: newUser })
  }

  updateUser(req: Request, res: Response) {
    const id = Number(req.params.id)
    const updatedUser = userService.updateUser(id, req.body)
    if (!updatedUser) {
      return res.status(404).json({ success: false, message: "User not found" })
    }
    res.json({ success: true, data: updatedUser })
  }

  deleteUser(req: Request, res: Response) {
    const id = Number(req.params.id)
    const success = userService.deleteUser(id)
    if (!success) {
      return res.status(404).json({ success: false, message: "User not found" })
    }
    res.json({ success: true, message: "User deleted" })
  }
}

export const userController = new UserController()
