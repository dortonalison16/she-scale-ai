import { Outlet, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, MessageSquare, Settings as SettingsIcon, LogOut, Menu, X, Rocket, Palette, Users, ShieldCheck, BrainCircuit } from 'lucide-react';
import { useState, useEffect } from 'react';

const MainLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const location = useLocation();

  useEffect(() => {
    fetch('/api/users/me')
      .then(res => res.json())
      .then(user => {
        if (user.role === 'admin') setIsAdmin(true);
      });
  }, []);

  const navigation = [
    { name: 'Operations Hub', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Community Feed', href: '/community', icon: Users },
    { name: 'Content Intelligence', href: '/content-intelligence', icon: BrainCircuit },
    { name: 'Aria AI Coach', href: '/aria', icon: MessageSquare },
    { name: 'Product Forge', href: '/forge', icon: Rocket },
    { name: 'Logo Lab', href: '/logo-lab', icon: Palette },
    { name: 'Settings', href: '/settings', icon: SettingsIcon },
  ];

  if (isAdmin) {
    navigation.push({ name: 'Admin Center', href: '/admin', icon: ShieldCheck });
  }

  return (
    <div className="min-h-screen bg-brand-bg-soft/30 flex text-brand-text font-inter">
      {/* Sidebar */}
      <aside className={`${isSidebarOpen ? 'w-64' : 'w-20'} bg-white border-r border-brand-bg-soft transition-all duration-300 flex flex-col`}>
        <div className="p-6 flex items-center justify-between">
          {isSidebarOpen && <span className="text-2xl font-black text-brand-primary tracking-tighter">SheScale AI</span>}
          <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 hover:bg-brand-bg-soft rounded-lg text-brand-secondary">
            {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          {navigation.map((item) => {
            const isActive = location.pathname === item.href;
            return (
              <Link
                key={item.name}
                to={item.href}
                className={`flex items-center p-3 rounded-xl transition-colors ${
                  isActive
                    ? 'bg-brand-primary/10 text-brand-primary font-bold'
                    : 'text-brand-secondary hover:bg-brand-bg-soft/50 font-medium'
                }`}
              >
                <item.icon size={20} className={isActive ? 'text-brand-primary' : 'text-brand-secondary'} />
                {isSidebarOpen && <span className="ml-3">{item.name}</span>}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-brand-bg-soft">
          <button className="flex items-center w-full p-3 text-brand-secondary hover:bg-brand-bg-soft/50 rounded-xl transition-colors font-medium">
            <LogOut size={20} />
            {isSidebarOpen && <span className="ml-3">Log out</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <header className="bg-white border-b border-brand-bg-soft h-16 flex items-center px-8 sticky top-0 z-10">
          <h1 className="text-xl font-bold tracking-tight">
            {navigation.find(n => n.href === location.pathname)?.name || 'Dashboard'}
          </h1>
        </header>

        <div className="p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default MainLayout;
