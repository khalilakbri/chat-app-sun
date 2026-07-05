import express from "express"
import http from "http"
import { Server } from "socket.io"
import "dotenv/config"

const app = express()
const httpServer = http.createServer(app)
const io = new Server(httpServer)

httpServer.listen(process.env.PORT)

app.use(express.static("public"))
app.set("view engine","ejs")

app.get("/",(req,res)=>{
    res.render("index")
})

io.on("connection",(socket)=>{
    console.log("User connected: "+socket.id)

    socket.on("set username",(username)=>{
        socket.username = username
    })

    socket.on("chat message",(msg)=>{
        io.emit("chat message",{
            username:socket.username,
            message:msg
        })
    })
})