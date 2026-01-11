import { useEffect } from 'react';

interface HintCoachProps {
  isOpen: boolean;
  onClose: () => void;
  message: string;
  color: 'white' | 'black';
}

export function HintCoach({ isOpen, onClose, message, color }: HintCoachProps) {
  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => onClose(), 5000); // Auto close after 5 seconds
      return () => clearTimeout(timer);
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const coachImage = color === 'white' ? '/assets/anime/gojo.png' : '/assets/anime/jinwoo.png';
  const coachName = color === 'white' ? 'Gojo Satoru' : 'Jinwoo';

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 animate-fade-in">
      <div className="bg-white rounded-lg p-6 max-w-md text-center shadow-2xl animate-scale-in">
        <div className="mb-4">
          <img
            src={coachImage}
            alt={coachName}
            className="w-24 h-24 mx-auto rounded-full border-4 border-gray-300 animate-bounce"
            onError={(e) => {
              e.currentTarget.src = color === 'white' ? '🥷' : '👹';
              e.currentTarget.className = 'text-6xl mx-auto animate-bounce';
            }}
          />
        </div>
        <h3 className="text-xl font-bold mb-2 text-gray-800">{coachName}</h3>
        <div className="bg-gray-100 rounded-lg p-4 mb-4 relative">
          <p className="text-gray-700">{message}</p>
          <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-100"></div>
        </div>
        <button
          onClick={onClose}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors"
        >
          Got it!
        </button>
      </div>
    </div>
  );
}