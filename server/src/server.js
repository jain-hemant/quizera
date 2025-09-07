import app from "./app.js"
import { PORT } from "./config/config.js"
import connectToDB from "./config/database.js"


app.listen(PORT, async () => {
    console.log(`Server started at http://localhost:${PORT} `)
    await connectToDB()
})

