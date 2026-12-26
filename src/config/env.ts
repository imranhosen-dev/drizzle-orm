import dotenv from 'dotenv'

dotenv.config()

const DATABASE_URL = process.env.DATABASE_URI
if (!DATABASE_URL) {
	throw new Error("Database url is missing is env.")
}

export const env = {
	DATABASE_URL,
	PORT: Number(process.env.PORT ?? 9000),
}
