import { Gamepad2, Puzzle, GraduationCap, Eye, Newspaper, Users, MoreHorizontal } from 'lucide-react';

interface SidebarProps {
  onItemClick: (section: string) => void;
}

export function Sidebar({ onItemClick }: SidebarProps) {
  const items = [
    { id: 'play', icon: Gamepad2, label: 'Play' },
    { id: 'puzzles', icon: Puzzle, label: 'Puzzles' },
    { id: 'learn', icon: GraduationCap, label: 'Learn' },
    { id: 'watch', icon: Eye, label: 'Watch' },
    { id: 'news', icon: Newspaper, label: 'News' },
    { id: 'social', icon: Users, label: 'Social' },
    { id: 'more', icon: MoreHorizontal, label: 'More' },
  ];

  return (
    <div className="fixed left-0 top-0 h-full w-16 bg-gray-900 flex flex-col items-center py-4 space-y-4 z-30">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <button
            key={item.id}
            onClick={() => onItemClick(item.id)}
            onMouseEnter={() => onItemClick(item.id)}
            className="flex flex-col items-center text-white hover:text-blue-400 transition-colors"
          >
            <Icon size={24} />
            <span className="text-xs mt-1">{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}