import React, { useState } from 'react';
import { View, User } from '../types';
import { 
  LayoutDashboard, 
  Briefcase, 
  User as UserIcon, 
  MessageSquare, 
  Wallet, 
  GraduationCap, 
  Settings, 
  Wand2, 
  Menu,
  X,
  LogOut,
  Bell
} from 'lucide-react';

interface LayoutProps {
  currentView: View;
  setView: (view: View) => void;
  children: React.ReactNode;
}

const NAV_ITEMS = [
  { view: View.DASHBOARD, label: 'Dashboard', icon: LayoutDashboard },
  { view: View.MARKETPLACE, label: 'Marketplace', icon: Briefcase },
  { view: View.AI_STUDIO, label: 'AI Studio', icon: Wand2 },
  { view: View.PROFILE, label: 'Profile', icon: UserIcon },
  { view: View.MESSAGES, label: 'Messages', icon: MessageSquare },
  { view: View.WALLET, label: 'Wallet', icon: Wallet },
  { view: View.EDUCATION, label: 'Education', icon: GraduationCap },
  { view: View.SETTINGS, label: 'Settings', icon: Settings },
];

export const Layout: React.FC<LayoutProps> = ({ currentView, setView, children }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Mock User
  const user: User = {
    id: '1',
    name: 'Alex Cyber',
    role: 'Freelancer',
    avatar: 'https://picsum.photos/200/200',
    balance: 4250.00
  };

  const NavContent = () => (
    <div className="flex flex-col h-full">
      <div className="p-6">
        <h1 className="text-2xl font-bold font-display tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-neon-purple to-neon-pink cursor-pointer" onClick={() => setView(View.LANDING)}>
          TalentSphere
        </h1>
      </div>

      <nav className="flex-1 px-4 space-y-2">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.view}
            onClick={() => {
              setView(item.view);
              setIsMobileMenuOpen(false);
            }}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300 group
              ${currentView === item.view 
                ? 'bg-neon-purple/20 text-white shadow-[0_0_15px_rgba(176,0,255,0.2)] border border-neon-purple/30' 
                : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
          >
            <item.icon className={`w-5 h-5 ${currentView === item.view ? 'text-neon-pink' : 'group-hover:text-neon-cyan'}`} />
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 mt-auto">
        <div className="glass-panel p-4 rounded-xl flex items-center space-x-3 hover:border-neon-blue/50 transition-colors cursor-pointer" onClick={() => setView(View.PROFILE)}>
          <img src={user.avatar} alt="User" className="w-10 h-10 rounded-full border-2 border-neon-blue" />
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-bold truncate">{user.name}</p>
            <p className="text-xs text-slate-400">{user.role}</p>
          </div>
          <LogOut className="w-4 h-4 text-slate-500 hover:text-red-400" />
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-bg-primary text-white flex overflow-hidden relative">
      {/* Ambient Background Glows */}
      <div className="fixed top-0 left-0 w-[500px] h-[500px] bg-neon-purple/10 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0" />
      <div className="fixed bottom-0 right-0 w-[500px] h-[500px] bg-neon-blue/10 rounded-full blur-[120px] translate-x-1/2 translate-y-1/2 pointer-events-none z-0" />

      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-[260px] glass-panel m-4 rounded-2xl h-[calc(100vh-32px)] sticky top-4 z-20">
        <NavContent />
      </aside>

      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 w-full h-[60px] glass-panel z-50 flex items-center justify-between px-4">
        <button onClick={() => setIsMobileMenuOpen(true)} className="p-2">
          <Menu className="w-6 h-6 text-white" />
        </button>
        <span className="font-display font-bold text-lg bg-clip-text text-transparent bg-gradient-to-r from-neon-purple to-neon-pink">TalentSphere</span>
        <img src={user.avatar} className="w-8 h-8 rounded-full border border-neon-cyan" alt="Profile" />
      </div>

      {/* Mobile Sidebar Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)} />
          <div className="absolute left-0 top-0 h-full w-[280px] bg-bg-secondary border-r border-white/10 shadow-2xl animate-in slide-in-from-left duration-300">
            <NavContent />
            <button 
              onClick={() => setIsMobileMenuOpen(false)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 h-screen overflow-y-auto overflow-x-hidden relative z-10 pt-[70px] lg:pt-0">
         {/* Top Header Area (Desktop only) */}
         <header className="hidden lg:flex items-center justify-between px-8 py-6">
            <h2 className="text-2xl font-bold">{NAV_ITEMS.find(n => n.view === currentView)?.label}</h2>
            <div className="flex items-center space-x-6">
              <div className="glass-panel px-4 py-2 rounded-full flex items-center space-x-2 text-sm text-neon-cyan">
                <Wallet className="w-4 h-4" />
                <span>${user.balance.toLocaleString()}</span>
              </div>
              <button className="relative p-2 rounded-full hover:bg-white/5 transition-colors">
                <Bell className="w-5 h-5 text-slate-400" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-neon-pink rounded-full animate-pulse" />
              </button>
            </div>
         </header>

         <div className="px-4 lg:px-8 pb-8">
           {children}
         </div>
      </main>
    </div>
  );
};