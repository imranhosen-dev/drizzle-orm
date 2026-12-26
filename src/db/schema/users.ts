import { integer, pgTable, varchar } from "drizzle-orm/pg-core"

export type NewUser = {
	id: number
	name: string
	age: number
	email: string
}

export const usersTable = pgTable("users", {
	id: integer().primaryKey().generatedAlwaysAsIdentity(),
	name: varchar({ length: 255 }),
	age: integer().notNull(),
	email: varchar({ length: 255 }).notNull().unique(),
})
