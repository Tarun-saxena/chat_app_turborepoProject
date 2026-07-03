"use client";

import { useState,useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
        const token = localStorage.getItem("token");

        if (!token) {
            router.replace("/signin");
        }
    }, []);


  const [roomId, setRoomId] = useState("");
  const [loading, setLoading] = useState(false);

  async function createRoom() {
    try {
      setLoading(true);
      const token=localStorage.getItem("token");

      const response = await fetch("http://localhost:3001/room/room", {
        method: "POST",
        headers:{
          authorization:`Bearer ${token}`,
        }
      });

      const data = await response.json();

      router.push(`/chat/${data.roomId}`);
    } catch (error) {
      console.error(error);
      alert("Failed to create room");
    } finally {
      setLoading(false);
    }
  }

  function joinRoom() {
    if (!roomId.trim()) {
      alert("Please enter a room id");
      return;
    }

    router.push(`/chat/${roomId}`);
  }

  return (
    <main className="min-h-screen flex items-center justify-center text-white">
      <div className="w-[400px] rounded-xl border  bg-red-400 p-8">

        <h1 className="text-4xl font-bold">
          Chat App
        </h1>

        <p className="mt-2 ">
          Create a room or join an existing one.
        </p>

        <button
          onClick={createRoom}
          disabled={loading}
          className="mt-8 w-full rounded-lg bg-white py-3 font-semibold text-black"
        >
          {loading ? "Creating..." : "Create Room"}
        </button>

        <div className="my-8 flex items-center gap-4">
          <div className="h-px flex-1 bg-white"></div>
          <span className="text-sm ">
            OR
          </span>
          <div className="h-px flex-1 bg-white"></div>
        </div>

        <input
          placeholder="Enter Room ID"
          value={roomId}
          onChange={(e) => setRoomId(e.target.value)}
          className="w-full rounded-lg border text-gray-400 bg-white p-3 outline-none"
        />

        <button
          onClick={joinRoom}
          className="mt-4 w-full rounded-lg bg-white py-3 font-semibold text-gray-900"
        >
          Join Room
        </button>

      </div>
    </main>
  );
}