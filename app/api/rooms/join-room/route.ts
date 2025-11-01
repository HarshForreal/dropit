import { NextResponse } from "next/server";
import { getRoomByCodeService } from "@/lib/services/roomService";

export async function POST(req: Request) {
  try {
    const { roomCode } = await req.json();
    const result = await getRoomByCodeService(roomCode);
    const statusCode = "status" in result ? result.status ?? 200 : 200;
    return NextResponse.json(result, { status: statusCode });
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Unknown error occurred";
    return NextResponse.json(
      { success: false, message: "Error joining room", error: errorMessage },
      { status: 500 }
    );
  }
}
