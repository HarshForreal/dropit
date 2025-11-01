import { CreateRoomModal } from "@/components/landing/CreateRoomModal";
import { JoinRoomBox } from "@/components/landing/JoinRoomBox";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center text-center">
      <h1 className="text-4xl font-bold mb-6">DropIt</h1>
      <p className="text-gray-600 mb-6">
        Instant file drop rooms — 15 min auto delete
      </p>

      <CreateRoomModal />
      <JoinRoomBox />
    </main>
  );
}
