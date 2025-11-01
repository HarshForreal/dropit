"use client";
import { useState } from "react";
import axios from "axios";
import { Button } from "@/components/ui/Button";
import { useRouter } from "next/navigation";

export default function CreateRoomPage() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleCreateRoom = async () => {
    try {
      setLoading(true);
      const response = await axios.post("/api/rooms/create-room");
      const { roomCode } = response.data;

      router.push(`/${roomCode}`);
    } catch (error) {
      console.error("Failed to create room", error);
      alert("Error creating room");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-[80vh] gap-4">
      <h1 className="text-2xl font-semibold">Create a Room</h1>
      <Button onClick={handleCreateRoom} disabled={loading}>
        {loading ? "Creating..." : "Create Room"}
      </Button>
    </div>
  );
}
