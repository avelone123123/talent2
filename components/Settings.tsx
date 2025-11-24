import React, { useState } from 'react';
import { User, Shield, Bell, Lock, Save, Camera } from 'lucide-react';

export const Settings: React.FC = () => {
  const [activeTab, setActiveTab] = useState('profile');

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'account', label: 'Account', icon: Lock },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'privacy', label: 'Privacy', icon: Shield },
  ];

  return (
    <div className="max-w-4xl mx-auto animate-in fade-in duration-500 pb-10">
      <h1 className="text-3xl font-bold font-display mb-8">Settings</h1>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Tabs Sidebar */}
        <div className="w-full md:w-64 space-y-2">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                activeTab === tab.id 
                  ? 'bg-neon-purple/20 text-white border border-neon-purple/30' 
                  : 'text-slate-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <tab.icon className={`w-5 h-5 ${activeTab === tab.id ? 'text-neon-pink' : ''}`} />
              <span className="font-medium">{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="flex-1 glass-panel p-8 rounded-2xl min-h-[500px]">
          {activeTab === 'profile' && (
            <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-300">
              <div className="flex items-center gap-6">
                <div className="relative group cursor-pointer">
                  <img src="https://picsum.photos/200/200" alt="Avatar" className="w-24 h-24 rounded-full border-2 border-white/20" />
                  <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Camera className="w-6 h-6 text-white" />
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-lg">Profile Photo</h3>
                  <p className="text-sm text-slate-400">Recommended 400x400px</p>
                  <button className="mt-2 text-sm text-neon-cyan hover:underline">Upload New</button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-300">Display Name</label>
                  <input type="text" defaultValue="Alex Cyber" className="w-full bg-bg-primary border border-white/10 rounded-lg p-3 focus:border-neon-purple outline-none" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-300">Title</label>
                  <input type="text" defaultValue="Senior Full Stack Dev" className="w-full bg-bg-primary border border-white/10 rounded-lg p-3 focus:border-neon-purple outline-none" />
                </div>
                <div className="col-span-full space-y-2">
                  <label className="text-sm font-bold text-slate-300">Bio</label>
                  <textarea defaultValue="Building the future of the web..." rows={4} className="w-full bg-bg-primary border border-white/10 rounded-lg p-3 focus:border-neon-purple outline-none" />
                </div>
              </div>
              
              <div className="pt-4 border-t border-white/10 flex justify-end">
                <button className="px-6 py-2 bg-gradient-to-r from-neon-purple to-neon-pink rounded-lg font-bold flex items-center gap-2 hover:opacity-90">
                  <Save className="w-4 h-4" /> Save Changes
                </button>
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
             <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
               <h3 className="font-bold text-lg mb-4">Email Notifications</h3>
               {['New Project Matches', 'Messages', 'Payment Received', 'Platform Updates'].map((item, i) => (
                 <div key={i} className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                   <span className="font-medium">{item}</span>
                   <label className="relative inline-flex items-center cursor-pointer">
                     <input type="checkbox" className="sr-only peer" defaultChecked={i < 2} />
                     <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-neon-green-500 peer-checked:bg-green-500"></div>
                   </label>
                 </div>
               ))}
             </div>
          )}

          {/* Placeholders for others */}
          {(activeTab === 'account' || activeTab === 'privacy') && (
            <div className="text-center py-20 text-slate-500 animate-in fade-in slide-in-from-right-4 duration-300">
               <Shield className="w-16 h-16 mx-auto mb-4 opacity-20" />
               <p>Security settings are managed by the Smart Contract Authority.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
