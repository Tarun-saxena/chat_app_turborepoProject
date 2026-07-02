import { WebSocketServer,WebSocket } from 'ws';

const wss = new WebSocketServer({ port: 8080 });
console.log("WebSocket server started on port 8080");

interface user {
    socket: WebSocket,
    roomId: string
}

const users: user[] = [];

wss.on('connection', (ws) => {
    console.log("New client connected");

    ws.on('error', console.error);

    ws.on('message', function message(data) {
       try{ const parsedmessage = JSON.parse(data.toString());
        if (parsedmessage.type === "join") {

            users.push({
                socket: ws,
                roomId: parsedmessage.roomId,
            });
            console.log(`User joined room: ${parsedmessage.roomId}`);

           
        } else if (parsedmessage.type === "chat") {

            users.forEach((user)=>{
                if(user.roomId=== parsedmessage.roomId){
                    user.socket.send(
                        JSON.stringify({
                            type:"chat",
                            roomId:parsedmessage.roomId,
                            message:parsedmessage.message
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