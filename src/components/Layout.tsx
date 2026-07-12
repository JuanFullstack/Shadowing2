import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Header } from './Header';

export function Layout() {
  return (
    <div className="font-body-md text-on-surface bg-background flex h-screen overflow-hidden">
      <Sidebar />
      <div className="flex-1 md:ml-64 flex flex-col h-full overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto custom-scrollbar">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
