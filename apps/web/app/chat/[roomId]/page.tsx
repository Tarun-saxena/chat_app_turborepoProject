"use client"
import { useParams } from "next/navigation";
import { useState, useEffect } from "react"


export default function ChatRoom() {
    const {roomId }=  useParams<{ roomId: string }>();
    const [socket, setSocket] = useState<WebSocket | null>(null);
    const [messages, setMessages] = useState<string[]>([]);
    const [message, setMessage] = useState("");

    useEffect(() => {
        // Create WebSocket connection.
        const ws = new WebSocket("ws://localhost:8080");

        ws.onopen = () => {
            console.log("connected to ws-server")

            ws.send(JSON.stringify({
                roomId: roomId,
                type: "join"
            }));
        };



        ws.addEventListener("message", (event) => {
            const data=JSON.parse(event.data);
            setMessages((prev) => [...prev, data.message])
        });

        ws.onclose=()=>{
            console.log("disconnected")
        };

        setSocket(ws);
        return () => {
        ws.close();
    };

    }, [roomId]);
   

    function sendMessage(){
        
        if (!socket || message.trim() === "") return;

    socket.send(
      JSON.stringify({
        type: "chat",
        roomId,
        message,
      })
    );

    setMessage("");

    };



    return (
        <main className="min-h-screen bg-red-400 text-white flex justify-center py-5">
            <div className="w-full max-w-3xl flex flex-col">

                <h1 className="text-3xl font-bold">
                    Room : {roomId}
                </h1>

                <div className="mt-6 h-[500px] rounded-xl border bg-white p-5 overflow-y-auto">

                    {messages.length === 0 && (
                        <p className="text-neutral-400">
                            No messages yet...
                        </p>
                    )}

                    {messages.map((msg, index) => (
                        <div
                            key={index}
                            className="mb-3 rounded-lg bg-neutral-700 p-3"
                        >
                            {msg}
                        </div>
                    ))}



                </div>

                <div className="mt-5 flex gap-3">

                    <input
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Type a message..."
                        className="w-full rounded-lg border text-gray-400 bg-white p-3 outline-none"
                    />

                    <button
                    onClick={sendMessage}

                        className="rounded-lg bg-gray-600 px-6 font-semibold hover:bg-gray-800"
                    >
                        Send
                    </button>

                </div>

            </div>
        </main>
    )
}