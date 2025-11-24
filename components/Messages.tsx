import React, { useState } from 'react';
import { Search, Phone, Video, MoreVertical, Send, Paperclip, Smile } from 'lucide-react';

interface Contact {
  id: string;
  name: string;
  avatar: string;
  status: 'online' | 'offline';
  lastMsg: string;
  time: string;
  unread: number;
}

export const Messages: React.FC = () => {
  const [activeChat, setActiveChat] = useState<string>('1');
  const [msgInput, setMsgInput] = useState('');

  const contacts: Contact[] = [
    { id: '1', name: 'Sarah Connor', avatar: 'https://picsum.photos/40/40?1', status: 'online', lastMsg: 'The project specs look great!', time: '10:30 AM', unread: 2 },
    { id: '2', name: 'John Doe', avatar: 'https://picsum.photos/40/40?2', status: 'offline', lastMsg: 'When can we schedule a call?', time: 'Yesterday', unread: 0 },
    { id: '3', name: 'Tech Solutions', avatar: 'https://picsum.photos/40/40?3', status: 'online', lastMsg: 'Payment released via escrow.', time: 'Mon', unread: 0 },
  ];

  const messages = [
    { id: 1, sender: 'them', text: 'Hi Alex, thanks for applying to the VR project.', time: '10:00 AM' },
    { id: 2, sender: 'me', text: 'Hello! Yes, I have extensive experience with Unity and WebXR.', time: '10:05 AM' },
    { id: 3, sender: 'them', text: 'That sounds perfect. Do you have a portfolio?', time: '10:15 AM' },
    { id: 4, sender: 'me', text: 'Sure, check out my profile here on TalentSphere. I just updated my latest works.', time: '10:20 AM' },
    { id: 5, sender: 'them', text: 'The project specs look great!', time: '10:30 AM' },
  ];

  return (
    <div className="h-[calc(100vh-140px)] glass-panel rounded-2xl flex overflow-hidden animate-in fade-in duration-500 border border-white/10">
      {/* Sidebar List */}
      <div className="w-80 border-r border-white/10 flex flex-col bg-bg-secondary/30">
        <div className="p-4 border-b border-white/10">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search chats..." 
              className="w-full bg-bg-primary border border-white/10 rounded-full py-2 pl-9 pr-4 text-sm focus:outline-none focus:border-neon-purple transition-colors"
            />
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto">
          {contacts.map(contact => (
            <div 
              key={contact.id}
              onClick={() => setActiveChat(contact.id)}
              className={`p-4 flex items-center gap-3 cursor-pointer transition-colors border-l-2 ${
                activeChat === contact.id 
                  ? 'bg-white/5 border-neon-purple' 
                  : 'border-transparent hover:bg-white/5'
              }`}
            >
              <div className="relative">
                <img src={contact.avatar} alt={contact.name} className="w-10 h-10 rounded-full" />
                {contact.status === 'online' && (
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-bg-secondary rounded-full" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-baseline mb-1">
                  <h4 className="font-bold text-sm truncate">{contact.name}</h4>
                  <span className="text-xs text-slate-500">{contact.time}</span>
                </div>
                <div className="flex justify-between items-center">
                   <p className="text-xs text-slate-400 truncate pr-2">{contact.lastMsg}</p>
                   {contact.unread > 0 && (
                     <span className="w-5 h-5 bg-neon-pink rounded-full flex items-center justify-center text-[10px] font-bold">{contact.unread}</span>
                   )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col bg-bg-primary/20">
        {/* Chat Header */}
        <div className="p-4 border-b border-white/10 flex justify-between items-center backdrop-blur-md">
          <div className="flex items-center gap-3">
             <img src={contacts.find(c => c.id === activeChat)?.avatar} className="w-10 h-10 rounded-full" alt="User" />
             <div>
               <h3 className="font-bold">{contacts.find(c => c.id === activeChat)?.name}</h3>
               <span className="text-xs text-green-400 flex items-center gap-1">
                 <span className="w-2 h-2 bg-green-500 rounded-full" /> Online
               </span>
             </div>
          </div>
          <div className="flex gap-2">
            <button className="p-2 hover:bg-white/10 rounded-full transition-colors"><Phone className="w-5 h-5 text-slate-400" /></button>
            <button className="p-2 hover:bg-white/10 rounded-full transition-colors"><Video className="w-5 h-5 text-slate-400" /></button>
            <button className="p-2 hover:bg-white/10 rounded-full transition-colors"><MoreVertical className="w-5 h-5 text-slate-400" /></button>
          </div>
        </div>

        {/* Messages List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map(msg => (
            <div key={msg.id} className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[70%] rounded-2xl p-4 relative group ${
                msg.sender === 'me' 
                  ? 'bg-neon-purple/20 border border-neon-purple/30 text-white rounded-tr-none' 
                  : 'bg-bg-secondary border border-white/10 text-slate-200 rounded-tl-none'
              }`}>
                <p className="text-sm">{msg.text}</p>
                <span className="text-[10px] text-slate-500 absolute bottom-1 right-3 opacity-0 group-hover:opacity-100 transition-opacity">{msg.time}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Input */}
        <div className="p-4 border-t border-white/10 bg-bg-secondary/30">
          <div className="flex gap-2 items-end">
            <button className="p-3 hover:bg-white/10 rounded-full text-slate-400 transition-colors">
              <Paperclip className="w-5 h-5" />
            </button>
            <div className="flex-1 bg-bg-primary border border-white/10 rounded-2xl flex items-center px-4 py-2 focus-within:border-neon-purple/50 transition-colors">
              <input 
                type="text" 
                value={msgInput}
                onChange={(e) => setMsgInput(e.target.value)}
                placeholder="Type a message..." 
                className="flex-1 bg-transparent border-none focus:ring-0 text-sm py-2"
              />
              <button className="ml-2 text-slate-400 hover:text-white"><Smile className="w-5 h-5" /></button>
            </div>
            <button 
              className="p-3 bg-neon-purple rounded-full text-white hover:bg-neon-pink transition-colors shadow-lg shadow-neon-purple/20"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
