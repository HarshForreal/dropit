import { NextResponse } from "next/server";
import { createRoomService } from "@/lib/services/roomService";

export async function POST() {
  try {
    const response = await createRoomService();
    return NextResponse.json(response, { status: 201 });
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Unknown error occurred";
    return NextResponse.json(
      { success: false, message: "Error creating room", error: errorMessage },
      { status: 500 }
    );
  }
}
