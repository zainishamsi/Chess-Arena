import { ReactNode, useState } from 'react';
import { Sidebar } from './Sidebar';
import { SidebarPanel } from './SidebarPanel';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [activePanel, setActivePanel] = useState<string | null>(null);

  return (
    <div className="flex">
      <Sidebar onItemClick={setActivePanel} />
      <SidebarPanel activePanel={activePanel} onClose={() => setActivePanel(null)} />
      <div className="flex-1 ml-16">
        <header className="flex h-16 shrink-0 items-center gap-2 px-4">
          <h1 className="text-xl font-bold">Chess Arena</h1>
        </header>
        <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
          {children}
        </div>
      </div>
    </div>
  );
}
