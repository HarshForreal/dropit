// Room-related types
export type CreateRoomResponse = {
  success: true;
  roomCode: string;
  expiresIn: number;
  roomUrl: string;
};

export type CreateRoomResponseClient = {
  success: boolean;
  roomCode?: string;
  roomUrl?: string;
  message?: string;
  error?: string;
};

export type ErrorResponse = {
  success: false;
  message: string;
  status?: number;
};

export type RoomServiceResponse = CreateRoomResponse | ErrorResponse;

// Component prop types
export interface RoomClientProps {
  roomCode: string;
  roomUrl: string;
  initialTimeLeft: number;
}

export type RoomPageProps = {
  params: Promise<{ roomCode: string }>;
};

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>;
