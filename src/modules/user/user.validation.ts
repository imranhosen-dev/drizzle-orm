import { z } from "zod"

export const createUserSchema = z.object({
	name: z.string().trim().min(2, {error: 'minimum 3 character required'}).max(255),
	age: z.int().min(0),
	email: z.email().trim().max(255).toLowerCase(),
})
