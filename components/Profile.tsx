import React, { useState } from 'react';
import { MapPin, Globe, Mail, Star, Share2, Edit3, Grid, List, Clock, ThumbsUp } from 'lucide-react';
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer, LineChart, Line, YAxis } from 'recharts';

export const Profile: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const user = {
    name: "Alex Cyber",
    role: "Senior Full Stack Dev",
    location: "Neo-Tokyo, JP",
    rating: 4.9,
    hourlyRate: 85,
    bio: "Building the future of the web. Expert in React, WebGL, and Solidity. 10+ years of experience in creating immersive digital experiences.",
    skills: ["React", "Node.js", "WebGL", "Solidity", "UI/UX", "Three.js"],
    stats: {
      projects: 142,
      hours: 3200,
      earned: 425000,
      successRate: 98
    }
  };

  const reviews = [
    { id: 1, client: "Future Corp", rating: 5, text: "Absolutely incredible work. The attention to detail is unmatched.", date: "2 days ago" },
    { id: 2, client: "Neon Systems", rating: 5, text: "Delivered ahead of schedule. Highly recommended!", date: "1 week ago" },
  ];

  const portfolio = [
    { id: 1, title: "Cyber Bank UI", img: "https://picsum.photos/400/300?random=1" },
    { id: 2, title: "NFT Marketplace", img: "https://picsum.photos/400/300?random=2" },
    { id: 3, title: "VR Social Hub", img: "https://picsum.photos/400/300?random=3" },
    { id: 4, title: "DeFi Dashboard", img: "https://picsum.photos/400/300?random=4" },
    { id: 5, title: "AI Assistant App", img: "https://picsum.photos/400/300?random=5" },
    { id: 6, title: "Game Landing", img: "https://picsum.photos/400/300?random=6" },
  ];

  return (
    <div className="animate-in fade-in duration-500 pb-10">
      {/* Header Profile Card */}
      <div className="glass-panel rounded-2xl overflow-hidden mb-8">
        <div className="h-48 bg-gradient-to-r from-neon-purple via-indigo-900 to-neon-blue relative">
          <div className="absolute inset-0 bg-black/20" />
        </div>
        <div className="px-8 pb-8 relative">
          <div className="flex flex-col md:flex-row items-end -mt-16 mb-6 gap-6">
            <div className="relative">
              <img src="https://picsum.photos/200/200" alt="Avatar" className="w-32 h-32 rounded-2xl border-4 border-bg-secondary shadow-[0_0_30px_rgba(176,0,255,0.5)]" />
              <div className="absolute bottom-2 right-2 w-4 h-4 bg-green-500 border-2 border-bg-secondary rounded-full" />
            </div>
            <div className="flex-1 mb-2">
              <div className="flex items-center gap-2 text-neon-cyan font-mono text-sm mb-1">
                <Star className="w-4 h-4 fill-current" />
                <span>Top Rated Freelancer</span>
              </div>
              <h1 className="text-3xl font-bold">{user.name}</h1>
              <p className="text-slate-400">{user.role}</p>
            </div>
            <div className="flex gap-3 mb-2">
              <button className="px-4 py-2 glass-panel hover:bg-white/10 rounded-lg flex items-center gap-2 transition-colors">
                <Share2 className="w-4 h-4" /> Share
              </button>
              <button className="px-4 py-2 bg-neon-purple/20 text-neon-purple border border-neon-purple/50 rounded-lg flex items-center gap-2 hover:bg-neon-purple/30 transition-colors">
                <Edit3 className="w-4 h-4" /> Edit Profile
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 pt-6 border-t border-white/10">
            <div className="flex items-center gap-3 text-slate-300">
               <MapPin className="w-5 h-5 text-slate-500" /> {user.location}
            </div>
            <div className="flex items-center gap-3 text-slate-300">
               <Globe className="w-5 h-5 text-slate-500" /> English, Japanese
            </div>
            <div className="flex items-center gap-3 text-slate-300">
               <Clock className="w-5 h-5 text-slate-500" /> Local Time: 14:20
            </div>
             <div className="flex items-center gap-3 text-slate-300">
               <span className="font-bold text-white text-xl">${user.hourlyRate}</span>/hr
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Left Sidebar */}
        <div className="space-y-6">
           <div className="glass-panel p-6 rounded-2xl">
             <h3 className="font-bold mb-4">Skills</h3>
             <div className="flex flex-wrap gap-2">
               {user.skills.map(skill => (
                 <span key={skill} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs hover:border-neon-blue/50 transition-colors cursor-default">
                   {skill}
                 </span>
               ))}
             </div>
           </div>

           <div className="glass-panel p-6 rounded-2xl">
             <h3 className="font-bold mb-4">Certifications</h3>
             <div className="space-y-4">
               <div className="flex items-center gap-3">
                 <div className="w-10 h-10 rounded bg-blue-500/20 flex items-center justify-center text-blue-400 font-bold">G</div>
                 <div>
                   <p className="text-sm font-bold">Google Cloud Pro</p>
                   <p className="text-xs text-slate-500">2023</p>
                 </div>
               </div>
               <div className="flex items-center gap-3">
                 <div className="w-10 h-10 rounded bg-purple-500/20 flex items-center justify-center text-purple-400 font-bold">A</div>
                 <div>
                   <p className="text-sm font-bold">AWS Solutions</p>
                   <p className="text-xs text-slate-500">2022</p>
                 </div>
               </div>
             </div>
           </div>
        </div>

        {/* Main Content Tabs */}
        <div className="lg:col-span-3">
          <div className="flex border-b border-white/10 mb-6 space-x-6">
            {['Overview', 'Portfolio', 'Reviews', 'Stats'].map(tab => (
              <button 
                key={tab}
                onClick={() => setActiveTab(tab.toLowerCase())}
                className={`pb-4 px-2 font-medium text-sm transition-colors relative ${
                  activeTab === tab.toLowerCase() ? 'text-neon-cyan' : 'text-slate-400 hover:text-white'
                }`}
              >
                {tab}
                {activeTab === tab.toLowerCase() && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-neon-cyan shadow-[0_0_10px_#00fff5]" />
                )}
              </button>
            ))}
          </div>

          {activeTab === 'overview' && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div className="glass-panel p-6 rounded-2xl">
                <h3 className="font-bold text-lg mb-4">About Me</h3>
                <p className="text-slate-300 leading-relaxed">{user.bio}</p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="glass-panel p-4 rounded-xl text-center">
                  <p className="text-3xl font-display font-bold text-white mb-1">{user.stats.projects}</p>
                  <p className="text-xs text-slate-400">Total Projects</p>
                </div>
                <div className="glass-panel p-4 rounded-xl text-center">
                  <p className="text-3xl font-display font-bold text-white mb-1">{user.stats.hours}</p>
                  <p className="text-xs text-slate-400">Hours Worked</p>
                </div>
                 <div className="glass-panel p-4 rounded-xl text-center">
                  <p className="text-3xl font-display font-bold text-white mb-1">${(user.stats.earned/1000).toFixed(0)}k</p>
                  <p className="text-xs text-slate-400">Total Earnings</p>
                </div>
                 <div className="glass-panel p-4 rounded-xl text-center">
                  <p className="text-3xl font-display font-bold text-neon-green-400 mb-1 text-green-400">{user.stats.successRate}%</p>
                  <p className="text-xs text-slate-400">Job Success</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'portfolio' && (
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
               {portfolio.map(item => (
                 <div key={item.id} className="group relative rounded-xl overflow-hidden cursor-pointer">
                   <img src={item.img} alt={item.title} className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110" />
                   <div className="absolute inset-0 bg-gradient-to-t from-bg-primary via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
                     <h4 className="font-bold text-lg translate-y-4 group-hover:translate-y-0 transition-transform duration-300">{item.title}</h4>
                   </div>
                 </div>
               ))}
             </div>
          )}

          {activeTab === 'reviews' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              {reviews.map(review => (
                <div key={review.id} className="glass-panel p-6 rounded-2xl">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-3">
                       <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center font-bold">
                         {review.client.substring(0,2)}
                       </div>
                       <div>
                         <h4 className="font-bold text-sm">{review.client}</h4>
                         <p className="text-xs text-slate-500">{review.date}</p>
                       </div>
                    </div>
                    <div className="flex text-yellow-500">
                      {[...Array(5)].map((_,i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                    </div>
                  </div>
                  <p className="text-slate-300 italic">"{review.text}"</p>
                </div>
              ))}
            </div>
          )}
          
          {activeTab === 'stats' && (
             <div className="glass-panel p-6 rounded-2xl animate-in fade-in slide-in-from-bottom-2 duration-300">
                <h3 className="font-bold mb-6">Earnings History</h3>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={[
                      {name: 'Jan', val: 4000}, {name: 'Feb', val: 3000}, {name: 'Mar', val: 5000},
                      {name: 'Apr', val: 4500}, {name: 'May', val: 6000}, {name: 'Jun', val: 5500}
                    ]}>
                      <XAxis dataKey="name" stroke="#64748b" />
                      <YAxis stroke="#64748b" />
                      <Tooltip contentStyle={{backgroundColor: '#1e293b', border: 'none'}} />
                      <Line type="monotone" dataKey="val" stroke="#00fff5" strokeWidth={3} dot={{fill: '#0f172a', strokeWidth: 2}} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
             </div>
          )}
        </div>
      </div>
    </div>
  );
};
