import dns from "node:dns"
dns.setServers(["8.8.8.8", "1.1.1.1"])
import express from "express"
import dotenv from "dotenv"
import connectDb from "./config/db.js"
import router from "./routes/auth.route.js"
dotenv.config()

const port = process.env.PORT

const app = express()
app.use(express.json())
app.use("/", router)
app.get("/", (req, res) => {
    res.json({ message: "hello from auth" })
})

// Connect to DB first, then start server
connectDb().then(() => {
    app.listen(port, () => {
        console.log(`auth started at ${port}`)
    })
}).catch((err) => {
    console.error("Failed to connect to DB, server not started:", err)
    process.exit(1)
})
