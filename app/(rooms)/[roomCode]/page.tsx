import { redirect } from "next/navigation";
import { getRoomByCodeService } from "@/lib/services/roomService";
import { RoomClient } from "./RoomClient";
import type { RoomPageProps } from "@/lib/types";

export default async function RoomPage({ params }: RoomPageProps) {
  const { roomCode } = await params;

  const roomData = await getRoomByCodeService(roomCode);

  if (!roomData.success) {
    redirect("/");
  }

  return (
    <RoomClient
      roomCode={roomCode}
      roomUrl={roomData.roomUrl}
      initialTimeLeft={roomData.expiresIn}
    />
  );
}
