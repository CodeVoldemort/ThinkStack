import express from "express"
const app = express()

app.get("/api/notes", (req, res) => {
    res.send("Hello world");
})

app.listen(3000, () => {
    console.log("Server is running.")
})