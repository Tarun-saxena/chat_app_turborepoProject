"use client"
import { useParams } from "next/navigation";
import { useState, useEffect, useRef } from "react"
import { jwtDecode } from "jwt-decode";
import { useRouter } from "next/navigation";
type ChatMessage = {
    userId: string,
    username: string,
    message: string
}
type JwtPayload = {
    username: string,
    userId: string
}

export default function ChatRoom() {
    const router = useRouter();
    const { roomId } = useParams<{ roomId: string }>();
    const [socket, setSocket] = useState<WebSocket | null>(null);
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [message, setMessage] = useState("");
    const [userId, setUserId] = useState("");
    const messagesRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const timer = setTimeout(() => {
            if (messagesRef.current) {
                messagesRef.current.scrollTop = messagesRef.current.scrollHeight;
            }
        }, 0);

        return () => clearTimeout(timer);
    }, [messages]);

    useEffect(() => {
        // Create WebSocket connection.
        const ws = new WebSocket("ws://localhost:8080");
        const token = localStorage.getItem("token");

        if (!token) {
            router.replace("/signin");
        }

        if (token) {
            const decoded = jwtDecode<JwtPayload>(token);
            setUserId(decoded.userId);
        }

        ws.onopen = () => {
            console.log("connected to ws-server")

            ws.send(JSON.stringify({
                roomId: roomId,
                type: "join",
                token: token,

            }));
        };



        ws.addEventListener("message", (event) => {
            const data = JSON.parse(event.data);
            setMessages((prev) => [...prev, data])
        });

        ws.onclose = () => {
            console.log("disconnected")
        };

        setSocket(ws);
        return () => {
            ws.close();
        };

    }, [roomId]);


    function sendMessage() {

        if (!socket || message.trim() === "") return;

        socket.send(
            JSON.stringify({
                type: "chat",
                message,
            })
        );

        setMessage("");

    };



    return (
        <main className="h-screen bg-red-300 flex justify-center py-6 px-4">
            <div className="w-full max-w-4xl flex flex-col">



                <div className="flex items-center justify-between rounded-xl bg-white px-6 py-4 shadow">

                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">
                            Chat Room
                        </h1>

                        <p className="text-sm text-gray-500">
                            Room : {roomId}
                        </p>
                    </div>

                    <button
                        onClick={() => {
                            localStorage.removeItem("token");
                            router.replace("/signin");
                        }}
                        className="rounded-lg bg-red-400 px-4 py-2 text-white font-semibold hover:bg-red-500 transition"
                    >
                        Logout
                    </button>

                </div>



                <div
                    ref={messagesRef}
                    className="mt-5 h-[550px] overflow-y-auto  bg-white p-6 shadow"
                >
                    {messages.length === 0 && (
                        <div className="flex h-full items-center justify-center">
                            <p className="text-gray-400">
                                No messages yet...
                            </p>
                        </div>
                    )}

                    {messages.map((msg, index) => {
                        const isMe = msg.userId === userId;

                        return (
                            <div
                                key={index}
                                className={`mb-4 flex ${isMe ? "justify-end" : "justify-start"
                                    }`}
                            >
                                <div
                                    className={`max-w-[65%] px-5 py-3 shadow-md ${isMe
                                            ? "rounded-3xl rounded-br-md bg-green-500 text-white"
                                            : "rounded-3xl rounded-bl-md bg-gray-700 text-white"
                                        }`}
                                >
                                    <p
                                        className={`mb-1 text-xs font-semibold ${isMe
                                                ? "text-green-100"
                                                : "text-red-300"
                                            }`}
                                    >
                                        {msg.username}
                                    </p>

                                    <p className="break-words text-sm">
                                        {msg.message}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>


                <div className="mt-5 rounded-xl bg-white p-4 shadow">

                    <div className="flex gap-3">

                        <input
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                    sendMessage();
                                }
                            }}
                            placeholder="Type a message..."
                            className="flex-1 rounded-lg border border-gray-300 px-4 py-3 text-gray-700 outline-none focus:border-green-500"
                        />

                        <button
                            onClick={sendMessage}
                            className="rounded-lg bg-red-400 px-7 py-3 font-semibold text-white hover:bg-gray-800 transition"
                        >
                            Send
                        </button>

                    </div>

                </div>

            </div>
        </main>
    );
}