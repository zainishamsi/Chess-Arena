import React from 'react';

export const Game: React.FC = () => {
  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-80px)]">
      <div className="text-center">
        <h1 className="text-2xl font-bold mb-4">Chess Game</h1>
        <p className="text-muted-foreground">Use the main ChessGame component for playing.</p>
      </div>
    </div>
  );
};