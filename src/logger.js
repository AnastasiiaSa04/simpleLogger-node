import fs from "fs/promises"

export async function loggerMessage(message) {
    const time = new Date(). toISOString()
    const logger = `[${time}], ${message}\n`

    try {
        await fs.appendFile("logger.txt", logger)
        console.log("Log added:", logger.trim())
    } catch  (error) {
        console.error("Cannot write a log", error )
    }

    
}