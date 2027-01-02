import type { Request, Response } from "express"
import * as userService from "./user.service"


// create user controller
export const createUser = async (req: Request, res: Response) => {
	
	const result = await userService.createUser(req.body)
	if (!result.ok) {
		res.status(409).json({
			success: false,
			message: result.error,
		})
		return
	}
	res.status(201).json({
		success: true,
		message: "User create successfully.",
		data: result.data,
	})
}

// get all users controller
export const getAllUsers = async (_req: Request, res: Response) => {
	const users = await userService.getAllUsers()
	res.status(200).json({
		success: true,
		message: "User retrived successfully.",
		data: users,
	})
}

// get single user by id

export const getUserById = async (req: Request, res: Response) => {
	const id = Number(req.params.id)
	const user = await userService.getUserById(id)
	if (!user) {
		res.status(404).json({ success: false, message: "User not found" })
	}
	res.status(200).json({
		success: true,
		message: "User retrived successfully.",
		data: user,
	})
}

// update user
export const updateUser = async (req: Request, res: Response) => {
	const id = Number(req.params.id)
	const result = await userService.updateUser(id, req.body)
	if (!result.ok) {
		const statusCode = result.reason === "NOT_FOUND" ? 404 : 409
		res.status(statusCode).json({
			success: false,
			message: result.error,
		})
		return
	}
	res.status(200).json({
		success: true,
		message: "User update successfull.",
		data: result.data,
	})
}

// delete user

export const deleteUser = async (req: Request, res: Response) => {
	const id = Number(req.params.id)
	const user = await userService.deleteUser(id)
	if (!user) {
		res.status(404).json({
			success: false,
			message: "User not found",
		})
	}
	res.status(200).json({
		success: true,
		message: "User delete successfully.",
		data: user,
	})
}
