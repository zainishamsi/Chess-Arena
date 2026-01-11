import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface RoomCreateJoinProps {
  onBack: () => void;
}

export function RoomCreateJoin({ onBack }: RoomCreateJoinProps) {
  const [roomId, setRoomId] = useState('');
  const [playerColor, setPlayerColor] = useState<'white' | 'black' | 'random'>('random');
  const navigate = useNavigate();

  const handleCreateRoom = () => {
    const newRoomId = Math.random().toString(36).substring(7);
    // TODO: connect to backend later
    alert(`Room created: ${newRoomId}`);
    navigate('/game');
  };

  const handleJoinRoom = () => {
    if (roomId) {
      // TODO: connect to backend later
      navigate('/game');
    }
  };

  return (
    <div className="container mx-auto p-4">
      <button onClick={onBack} className="mb-4 text-blue-500">← Back</button>
      <h1 className="text-2xl font-bold mb-4">Private Room</h1>

      <div className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold">Create Room</h2>
          <select
            value={playerColor}
            onChange={(e) => setPlayerColor(e.target.value as 'white' | 'black' | 'random')}
            className="border p-2 rounded mr-2"
          >
            <option value="random">Random</option>
            <option value="white">White</option>
            <option value="black">Black</option>
          </select>
          <button
            onClick={handleCreateRoom}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Create Room
          </button>
        </div>

        <div>
          <h2 className="text-lg font-semibold">Join Room</h2>
          <input
            type="text"
            placeholder="Enter Room ID"
            value={roomId}
            onChange={(e) => setRoomId(e.target.value)}
            className="border p-2 rounded mr-2"
          />
          <button
            onClick={handleJoinRoom}
            className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
          >
            Join Room
          </button>
        </div>
      </div>
    </div>
  );
}