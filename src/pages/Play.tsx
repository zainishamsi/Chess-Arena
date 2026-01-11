import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Matchmaking } from '../components/play/Matchmaking';
import { RoomCreateJoin } from '../components/play/RoomCreateJoin';

export default function Play() {
  const [mode, setMode] = useState<'lobby' | 'matchmaking' | 'room'>('lobby');
  const navigate = useNavigate();

  const handlePlayOnline = () => {
    setMode('matchmaking');
    // Mock matchmaking
    setTimeout(() => {
      navigate('/game');
    }, 3000);
  };

  const handleCreateRoom = () => {
    setMode('room');
  };

  if (mode === 'matchmaking') {
    return <Matchmaking onCancel={() => setMode('lobby')} />;
  }

  if (mode === 'room') {
    return <RoomCreateJoin onBack={() => setMode('lobby')} />;
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Play Chess</h1>
      <div className="space-y-4">
        <button
          onClick={handlePlayOnline}
          className="w-full bg-blue-500 text-white p-4 rounded hover:bg-blue-600"
        >
          Play Online (Random Opponent)
        </button>
        <button
          onClick={handleCreateRoom}
          className="w-full bg-green-500 text-white p-4 rounded hover:bg-green-600"
        >
          Create/Join Private Room
        </button>
      </div>
    </div>
  );
}