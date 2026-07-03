import { WebSocketServer,WebSocket } from 'ws';
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();
const wss = new WebSocketServer({ port: 8080 });
console.log("WebSocket server started on port 8080");

interface user {
    socket: WebSocket,
    roomId: string,
    username:string,
    userId:string

};

interface JwtPayload{
    userId:string,
    username:string
};

const users: user[] = [];

wss.on('connection', (ws) => {
    console.log("New client connected");

    ws.on('error', console.error);

    ws.on('message', function message(data) {
       try{ 
        const parsedmessage = JSON.parse(data.toString());
        if (parsedmessage.type === "join") {

            const decoded=jwt.verify(
                parsedmessage.token,
                process.env.JWT_SECRET!
            )as JwtPayload

            users.push({
                socket: ws,
                roomId: parsedmessage.roomId,
                username:decoded.username,
                userId:decoded.userId

            });
            console.log(`${decoded.username} joined room: ${parsedmessage.roomId}`);

           
        } else if (parsedmessage.type === "chat") {
            const sender = users.find(user => user.socket === ws);
            if(!sender)return;

            users.forEach((user)=>{
                if(user.roomId=== sender.roomId){
                    user.socket.send(
                        JSON.stringify({
                            type:"chat",
                            username:sender.username,
                            message:parsedmessage.message,
                            userId:sender.userId
                        })

                    )
                }
            })

        }}catch(e){
            console.log(e);
        }

    });

    ws.on("close",()=>{
        console.log("Client disconnected");

        const index = users.findIndex((user) => user.socket === ws);

        if (index !== -1) {
            users.splice(index, 1);
        }

    })










});