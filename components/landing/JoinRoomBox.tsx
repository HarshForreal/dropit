"use client";
import React, { useState } from "react";
import { Input } from "../ui/Input";
import { Button } from "../ui/Button";

export const JoinRoomBox = () => {
  const [roomCode, setRoomCode] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleJoin = async () => {
    if (!roomCode.trim()) {
      setError("Please enter a room code");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const res = await fetch("/api/rooms/join-room", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ roomCode: roomCode.trim().toUpperCase() }),
      });

      const data = await res.json();

      if (data.success) {
        window.location.href = `/${roomCode.trim().toUpperCase()}`;
      } else {
        setError(data.message || "Room not found or expired");
      }
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Unknown error occurred";
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleJoin();
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setRoomCode(e.target.value.toUpperCase());
    if (error) setError("");
  };

  return (
    <div className="flex flex-col gap-2 mt-4">
      <div className="flex gap-2">
        <Input
          placeholder="Enter Room Code"
          value={roomCode}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          className="w-60"
          aria-label="Room code input"
          tabIndex={0}
          disabled={isLoading}
        />
        <Button onClick={handleJoin} disabled={isLoading}>
          {isLoading ? "Joining..." : "Join"}
        </Button>
      </div>
      {error && (
        <p className="text-sm text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
};
