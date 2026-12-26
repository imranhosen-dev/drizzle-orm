import cookieParser from "cookie-parser"
import cors from "cors"
import { eq } from "drizzle-orm"
import express, { type Request, type Response } from "express"
import { db } from "./db"
import { usersTable } from "./db/schema/users"

export const app = express()

export type NewUser = {
	id: number
	name: string
	age: number
	email: string
}

const corsOptions = {
	origin: ["http://localhost:5000"],
	optionsSuccessStatus: 200,
}

app.use(cors(corsOptions))
app.use(cookieParser())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.get("/", (_req: Request, res: Response) => {
	res.status(200).json({
		success: true,
		message: "This is root route",
		author: "ImranNazirMim",
	})
})

// get users
app.get("/api/users", async (_req: Request, res: Response) => {
	const result = await db.select().from(usersTable)
	res.status(200).json({
		success: true,
		message: "User retrieved successfully.",
		data: result,
	})
})

// create users

app.post("/api/users", async (req: Request, res: Response) => {
	const [users] = await db.insert(usersTable).values(req.body).returning()
	res.status(201).json({
		success: true,
		message: "User create successfully.",
		data: users,
	})
})

// get single users

app.get("/api/users/:id", async (req: Request, res: Response) => {
	const userId = Number(req.params.id)
	const [user] = await db
		.select()
		.from(usersTable)
		.where(eq(usersTable.id, userId))
	if (!user) {
		res.status(404).json({
			success: false,
			message: "User not found",
		})
		return
	}
	res.status(200).json({
		success: true,
		message: "User retrieved successfully.",
		data: user,
	})
})
