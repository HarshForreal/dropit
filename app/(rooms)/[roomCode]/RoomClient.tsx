"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { formatTime } from "@/lib/utils/formatTime";
import { copyToClipboard } from "@/lib/utils/clipboard";
import type { RoomClientProps } from "@/lib/types";

export const RoomClient = ({
  roomCode,
  roomUrl,
  initialTimeLeft,
}: RoomClientProps) => {
  const router = useRouter();
  const [timeLeft, setTimeLeft] = useState(initialTimeLeft);

  // Countdown timer
  useEffect(() => {
    if (timeLeft <= 0) return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          router.push("/");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [timeLeft, router]);

  const handleCopyToClipboard = (text: string) => {
    copyToClipboard(text);
  };

  const handleLeaveRoom = () => {
    router.push("/");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 px-4">
      <h1 className="text-2xl font-bold text-center">Room Code: {roomCode}</h1>

      {/* Room URL + Copy */}
      <div className="flex flex-col items-center gap-2">
        <p className="text-gray-600 text-lg">Share this link:</p>
        <div className="flex gap-2 items-center">
          <span className="bg-gray-100 px-3 py-2 rounded-md text-sm break-all max-w-xs">
            {roomUrl}
          </span>
          <Button onClick={() => handleCopyToClipboard(roomUrl)}>Copy</Button>
        </div>
      </div>

      {/* Countdown */}
      <div className="text-xl font-semibold text-red-600">
        Time Left: {formatTime(timeLeft)}
      </div>

      {/* Drag and Drop UI */}
      <div className="w-[90%] max-w-md border-2 border-dashed border-gray-400 rounded-lg p-8 flex items-center justify-center text-gray-500 cursor-pointer hover:bg-gray-50">
        Drag & Drop files here or click to upload
      </div>

      {/* Leave Room */}
      <Button onClick={handleLeaveRoom}>Leave Room</Button>
    </div>
  );
};
