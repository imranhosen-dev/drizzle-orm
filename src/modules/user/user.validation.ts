import { z } from "zod"

export const createUserSchema = z.object({
	name: z
		.string({ error: "name must be text, 1-255 characters" })
		.trim()
		.min(2, { error: "mimimum 2 characters" })
		.max(255, { error: "maximux 255 characters." }),
	age: z
		.int({ error: "age must be a whole number" })
		.min(10, { error: "minimum age 10." }),
	email: z
		.email({ error: "email is not valid" })
		.trim()
		.max(255, { error: "email is not valid and maximum 255 characters" })
		.toLowerCase(),
})

export const updateUserSchema = createUserSchema
	.exactPartial()
	.refine((data) => Object.keys(data).length > 0, {
		error: "Send at least one field to update",
	})

export type createUserInputType = z.infer<typeof createUserSchema>
export type updateUserInputType = z.infer<typeof updateUserSchema>
