"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "../ui/Button";
import { Modal } from "../ui/Modal";
import { copyToClipboard } from "@/lib/utils/clipboard";
import type { CreateRoomResponseClient } from "@/lib/types";

export const CreateRoomModal = () => {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [roomUrl, setRoomUrl] = useState("");
  const [roomCode, setRoomCode] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleCreateRoom = async () => {
    setIsLoading(true);
    setError("");

    try {
      const res = await fetch("/api/rooms/create-room", { method: "POST" });
      const data: CreateRoomResponseClient = await res.json();

      if (data.success && data.roomCode && data.roomUrl) {
        setRoomCode(data.roomCode);
        setRoomUrl(data.roomUrl);
      } else {
        setError(data.message || data.error || "Failed to create room");
      }
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Unknown error occurred";
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleOpenModal = () => {
    setOpen(true);
    setRoomCode("");
    setRoomUrl("");
    setError("");
    handleCreateRoom();
  };

  const handleCloseModal = () => {
    setOpen(false);
    setError("");
  };

  const handleCopyRoomCode = () => {
    if (roomCode) {
      copyToClipboard(roomCode);
    }
  };

  const handleCopyRoomUrl = () => {
    if (roomUrl) {
      copyToClipboard(roomUrl);
    }
  };

  const handleGoToRoom = () => {
    if (roomCode) {
      router.push(`/${roomCode}`);
      setOpen(false);
    }
  };

  return (
    <>
      <Button onClick={handleOpenModal} disabled={isLoading}>
        Create Room
      </Button>

      <Modal isOpen={open} onClose={handleCloseModal}>
        <div className="text-center">
          {error && (
            <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg">
              {error}
            </div>
          )}

          <p className="font-medium mb-2">Room Code:</p>
          <div className="flex items-center justify-center gap-2 mb-4">
            <p className="text-xl font-bold">{roomCode || "Loading..."}</p>
            {roomCode && (
              <button
                onClick={handleCopyRoomCode}
                className="px-2 py-1 text-sm bg-blue-100 hover:bg-blue-200 rounded"
                aria-label="Copy room code"
                tabIndex={0}
              >
                Copy
              </button>
            )}
          </div>

          <p className="font-medium mb-2">Room Link:</p>
          <div className="flex flex-col items-center gap-2">
            <p className="break-all text-blue-600 font-semibold text-sm">
              {roomUrl || "Generating link..."}
            </p>
            {roomUrl && (
              <div className="flex gap-2">
                <button
                  onClick={handleCopyRoomUrl}
                  className="px-3 py-1 text-sm bg-blue-100 hover:bg-blue-200 rounded"
                  aria-label="Copy room URL"
                  tabIndex={0}
                >
                  Copy Link
                </button>
                <Button onClick={handleGoToRoom} className="text-sm px-3 py-1">
                  Go to Room
                </Button>
              </div>
            )}
          </div>
        </div>
      </Modal>
    </>
  );
};
