import { prisma } from "@/lib/prisma";
import { generateRoomCode } from "@/lib/utils/generateRoomCode";
import { ROOM_EXPIRE_TIME } from "@/lib/constants";
import type {
  CreateRoomResponse,
  ErrorResponse,
  RoomServiceResponse,
} from "@/lib/types";

export async function createRoomService(): Promise<CreateRoomResponse> {
  const roomCode = generateRoomCode();
  const expiresAt = new Date(Date.now() + ROOM_EXPIRE_TIME);

  const room = await prisma.room.create({
    data: { roomCode, expiresAt },
  });

  const roomUrl = `${
    process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"
  }/${room.roomCode}`;

  return {
    success: true,
    roomCode: room.roomCode,
    expiresIn: ROOM_EXPIRE_TIME / 1000,
    roomUrl,
  };
}

export async function getRoomByCodeService(
  roomCode: string
): Promise<RoomServiceResponse> {
  const room = await prisma.room.findUnique({ where: { roomCode } });

  if (!room) return { success: false, message: "Room not found", status: 404 };

  if (room.expiresAt < new Date()) {
    await prisma.room.delete({ where: { roomCode } });
    return { success: false, message: "Room expired", status: 410 };
  }

  const roomUrl = `${
    process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"
  }/${room.roomCode}`;
  return {
    success: true,
    roomCode: room.roomCode,
    expiresIn: Math.floor((room.expiresAt.getTime() - Date.now()) / 1000),
    roomUrl,
  };
}
