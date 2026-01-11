import { Link } from 'react-router-dom';

interface SidebarPanelProps {
  activePanel: string | null;
  onClose: () => void;
}

export function SidebarPanel({ activePanel, onClose }: SidebarPanelProps) {
  if (!activePanel) return null;

  const menus: Record<string, { label: string; link?: string; special?: boolean }[]> = {
    play: [
      { label: 'Play Online', link: '/play' },
      { label: 'Play vs Bot' },
      { label: 'Play Coach' },
      { label: 'Tournaments', link: '/tournaments' },
      { label: '4 Player / Variants' },
      { label: 'Leaderboard', link: '/leaderboard' },
      { label: 'Match History', link: '/history' },
    ],
    puzzles: [
      { label: 'Puzzles', link: '/puzzles' },
      { label: 'Puzzle Rush' },
      { label: 'Puzzle Battle' },
      { label: 'Daily Puzzle' },
      { label: 'Custom Puzzles' },
    ],
    learn: [
      { label: 'Lessons' },
      { label: 'Openings' },
      { label: 'Analysis' },
      { label: 'Endgames' },
      { label: 'Practice' },
      { label: 'Lesson Library' },
      { label: 'AI Coach', special: true },
    ],
    watch: [
      { label: 'Events' },
      { label: 'Streamers' },
      { label: 'ChessTV' },
      { label: 'Playing Now' },
      { label: 'Tutorial Video', special: true },
    ],
    news: [
      { label: 'Article 1' },
      { label: 'Article 2' },
      { label: 'Article 3' },
    ],
    social: [
      { label: 'Friends', link: '/social' },
      { label: 'Clubs', link: '/clubs' },
      { label: 'Forums' },
      { label: 'Coaches' },
    ],
    more: [
      { label: 'Settings' },
      { label: 'Themes' },
      { label: 'Light / Dark mode' },
      { label: 'Profile & Sign Out' },
    ],
  };

  const options = menus[activePanel] || [];

  return (
    <>
      <div className="fixed inset-0 bg-black bg-opacity-50 z-10" onClick={onClose}></div>
      <div className={`fixed left-16 top-0 h-full w-64 bg-black text-white p-4 transform transition-transform duration-300 ease-in-out z-20 ${activePanel ? 'translate-x-0' : '-translate-x-full'}`}>
        <h2 className="text-lg font-bold mb-4 capitalize">{activePanel}</h2>
        <ul className="space-y-2">
          {options.map((option, index) => (
            <li key={index}>
              {option.special ? (
                option.label === 'AI Coach' ? (
                  <div className="p-2">
                    <p className="font-semibold">{option.label}</p>
                    <p>Unlock full training for $1</p>
                  </div>
                ) : option.label === 'Tutorial Video' ? (
                  <div className="p-2">
                    <p className="font-semibold mb-2">{option.label}</p>
                    <iframe
                      width="100%"
                      height="200"
                      src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                      title="Tutorial Video"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    ></iframe>
                  </div>
                ) : null
              ) : option.link ? (
                <Link to={option.link} className="block hover:bg-gray-800 p-2 rounded" onClick={onClose}>
                  {option.label}
                </Link>
              ) : (
                <div className="block hover:bg-gray-800 p-2 rounded cursor-pointer">
                  {option.label}
                  {/* TODO: Implement backend later */}
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}