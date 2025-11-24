import React from 'react';
import { Project, View } from '../types';
import { 
  TrendingUp, 
  Clock, 
  CheckCircle, 
  DollarSign, 
  MoreHorizontal, 
  Star,
  MapPin,
  Filter,
  Search,
  ArrowRight,
  Shield,
  Zap,
  Globe,
  Play,
  Sparkles
} from 'lucide-react';
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer } from 'recharts';

// --- LANDING PAGE ---
export const LandingPage: React.FC<{ onEnter: () => void }> = ({ onEnter }) => {
  return (
    <div className="min-h-screen bg-bg-primary text-white overflow-x-hidden">
      {/* Hero */}
      <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-purple/20 rounded-full blur-[100px] animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-blue/20 rounded-full blur-[100px] animate-pulse-slow delay-1000" />
        
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto space-y-8">
          <div className="inline-block px-4 py-1 rounded-full border border-neon-cyan/30 bg-neon-cyan/10 text-neon-cyan text-sm mb-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
            The Future of Freelancing is Here
          </div>
          <h1 className="text-6xl md:text-8xl font-display font-bold tracking-tight leading-tight">
            Find Your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-purple via-neon-pink to-neon-blue">Digital Destiny</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-400 max-w-2xl mx-auto font-light">
            A Neo-Brutalist marketplace powered by AI matching and secured by smart contracts. 
            Connect, Create, Conquer.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
            <button 
              onClick={onEnter}
              className="px-8 py-4 bg-white text-bg-primary font-bold rounded-full text-lg hover:scale-105 transition-transform shadow-[0_0_30px_rgba(255,255,255,0.3)]"
            >
              Start Exploring
            </button>
            <button className="px-8 py-4 glass-panel border-white/20 rounded-full text-lg font-medium hover:bg-white/10 transition-colors flex items-center gap-2">
              <Play className="w-4 h-4 fill-current" />
              Watch Demo
            </button>
          </div>
        </div>

        {/* Floating Cards (Decorative) */}
        <div className="absolute top-1/3 left-10 hidden xl:block animate-float">
          <div className="glass-panel p-4 rounded-xl border-l-4 border-neon-purple w-64">
            <div className="flex items-center gap-3">
              <img src="https://picsum.photos/40/40?1" className="rounded-full w-10 h-10" alt="user" />
              <div>
                <p className="font-bold text-sm">Anna K.</p>
                <p className="text-xs text-green-400">Just earned $4,500</p>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-1/3 right-10 hidden xl:block animate-float" style={{ animationDelay: '2s' }}>
          <div className="glass-panel p-4 rounded-xl border-l-4 border-neon-blue w-64">
             <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-neon-blue/20 flex items-center justify-center">
                <Shield className="w-5 h-5 text-neon-blue" />
              </div>
              <div>
                <p className="font-bold text-sm">Escrow Secure</p>
                <p className="text-xs text-slate-400">Payment protected</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <section className="py-24 px-4 bg-bg-secondary/30">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
           {[
             { title: 'AI Matching', icon: Zap, color: 'text-neon-purple', desc: 'Our Gemini-powered engine connects you with the perfect projects instantly.' },
             { title: 'Global Network', icon: Globe, color: 'text-neon-blue', desc: 'Work with top-tier clients and talent from over 120 countries.' },
             { title: 'Secure Payments', icon: Shield, color: 'text-neon-pink', desc: 'Smart contracts ensure you get paid exactly when the job is done.' }
           ].map((feature, i) => (
             <div key={i} className="glass-panel p-8 rounded-2xl hover:bg-white/5 transition-all duration-300 group cursor-default">
               <feature.icon className={`w-12 h-12 ${feature.color} mb-6 group-hover:scale-110 transition-transform`} />
               <h3 className="text-2xl font-bold font-display mb-4">{feature.title}</h3>
               <p className="text-slate-400 leading-relaxed">{feature.desc}</p>
             </div>
           ))}
        </div>
      </section>
    </div>
  );
};

// --- DASHBOARD ---
export const Dashboard: React.FC<{ setView: (v: View) => void }> = ({ setView }) => {
  const stats = [
    { label: 'Active Projects', value: '12', icon: TrendingUp, color: 'text-neon-purple', trend: '+2 this week' },
    { label: 'Completed', value: '148', icon: CheckCircle, color: 'text-neon-blue', trend: '98% success rate' },
    { label: 'Earnings', value: '$4,250', icon: DollarSign, color: 'text-neon-pink', trend: '+15% vs last month' },
  ];

  const projects = [
    { title: 'Cyberpunk UI Kit Design', client: 'NeonTech Industries', due: '2 days', price: 1200, status: 'In Progress' },
    { title: 'AI Model Integration', client: 'FutureSoft', due: '5 days', price: 3500, status: 'Review' },
    { title: 'Blockchain Smart Contract', client: 'DeFi Dao', due: '1 week', price: 5000, status: 'Not Started' },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in fade-in duration-500">
      {/* Left Column - Stats & Recommendations */}
      <div className="space-y-8">
        <div className="grid grid-cols-1 gap-4">
          {stats.map((stat, idx) => (
            <div key={idx} className="glass-panel p-6 rounded-2xl relative overflow-hidden group">
              <div className="absolute right-0 top-0 w-24 h-24 bg-white/5 rounded-full -mr-12 -mt-12 group-hover:scale-150 transition-transform duration-500" />
              <div className="flex justify-between items-start mb-4">
                <div className={`p-3 rounded-xl bg-white/5 ${stat.color}`}>
                  <stat.icon className="w-6 h-6" />
                </div>
                <span className="text-xs text-green-400 font-mono">{stat.trend}</span>
              </div>
              <h3 className="text-3xl font-bold font-display">{stat.value}</h3>
              <p className="text-slate-400 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="glass-panel p-6 rounded-2xl">
           <h3 className="font-bold mb-4 flex items-center gap-2">
             <Sparkles className="w-4 h-4 text-neon-purple" />
             AI Recommendations
           </h3>
           <div className="space-y-4">
             <div className="p-4 bg-white/5 rounded-xl border border-white/5 hover:border-neon-purple/50 transition-colors cursor-pointer">
               <div className="flex justify-between items-start mb-2">
                 <h4 className="font-bold">Holographic 3D Map</h4>
                 <span className="text-xs bg-neon-purple/20 text-neon-purple px-2 py-0.5 rounded">98% Match</span>
               </div>
               <p className="text-xs text-slate-400 mb-3">Create a city map overlay using WebGL...</p>
               <div className="flex justify-between items-center text-sm">
                 <span className="font-mono text-neon-cyan">$2,800</span>
                 <button className="text-xs hover:text-white text-slate-400">View Details</button>
               </div>
             </div>
           </div>
        </div>
      </div>

      {/* Center Column - Activity & Projects */}
      <div className="lg:col-span-2 space-y-8">
         <div className="glass-panel p-6 rounded-2xl">
           <div className="flex justify-between items-center mb-6">
             <h3 className="font-bold text-lg">Active Projects</h3>
             <button className="text-sm text-neon-blue hover:underline">View All</button>
           </div>
           
           <div className="space-y-4">
             {projects.map((project, idx) => (
               <div key={idx} className="flex flex-col sm:flex-row items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5 hover:bg-white/10 transition-colors">
                 <div className="flex items-center gap-4 w-full sm:w-auto">
                   <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center font-bold text-xs">
                     {project.client.substring(0,2).toUpperCase()}
                   </div>
                   <div>
                     <h4 className="font-bold">{project.title}</h4>
                     <p className="text-xs text-slate-400">{project.client}</p>
                   </div>
                 </div>
                 <div className="flex items-center gap-6 mt-4 sm:mt-0 w-full sm:w-auto justify-between sm:justify-end">
                   <div className="text-right">
                     <p className="font-mono text-neon-cyan font-bold">${project.price}</p>
                     <div className="flex items-center gap-1 text-xs text-orange-400">
                       <Clock className="w-3 h-3" />
                       <span>{project.due}</span>
                     </div>
                   </div>
                   <div className={`px-3 py-1 rounded-full text-xs font-medium border ${
                     project.status === 'In Progress' ? 'bg-blue-500/20 text-blue-400 border-blue-500/30' :
                     project.status === 'Review' ? 'bg-purple-500/20 text-purple-400 border-purple-500/30' :
                     'bg-slate-500/20 text-slate-400 border-slate-500/30'
                   }`}>
                     {project.status}
                   </div>
                 </div>
               </div>
             ))}
           </div>
         </div>

         {/* Chart Placeholder */}
         <div className="glass-panel p-6 rounded-2xl min-h-[300px]">
            <h3 className="font-bold text-lg mb-6">Earnings Analytics</h3>
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={[
                  { name: 'Mon', amt: 2400 }, { name: 'Tue', amt: 1398 }, { name: 'Wed', amt: 9800 }, 
                  { name: 'Thu', amt: 3908 }, { name: 'Fri', amt: 4800 }, { name: 'Sat', amt: 3800 }, 
                  { name: 'Sun', amt: 4300 }
                ]}>
                   <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                   <Tooltip 
                      contentStyle={{ backgroundColor: '#1e293b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                      itemStyle={{ color: '#fff' }}
                      cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                   />
                   <Bar dataKey="amt" fill="#b000ff" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
         </div>
      </div>
    </div>
  );
};

// --- MARKETPLACE ---
export const Marketplace: React.FC = () => {
  const jobs: Project[] = [
    { id: '1', title: 'Neo-Tokyo VR Experience', description: 'Building a fully immersive VR city environment using Unity and Blender.', budget: 5000, deadline: '3 weeks', tags: ['VR', 'Unity', '3D'], match: 98, client: 'MetaVerse Corp' },
    { id: '2', title: 'Cyber Security Audit', description: 'Full penetration testing for our DeFi protocol.', budget: 8000, deadline: '1 week', tags: ['Security', 'Blockchain'], match: 85, client: 'SafeChain' },
    { id: '3', title: 'AI Chatbot Persona', description: 'Develop a quirky personality for our customer service AI agent.', budget: 1500, deadline: '5 days', tags: ['AI', 'NLP', 'Creative Writing'], match: 92, client: 'BotBuilders' },
    { id: '4', title: 'Retro Synthwave Album Art', description: 'Create 3D album art for an upcoming synthwave release.', budget: 800, deadline: '3 days', tags: ['Design', '3D', 'Art'], match: 76, client: 'Neon Records' },
  ];

  return (
    <div className="flex flex-col lg:flex-row gap-8 h-[calc(100vh-140px)] animate-in fade-in duration-500">
      {/* Sidebar Filters */}
      <div className="w-full lg:w-64 flex-shrink-0 space-y-6 overflow-y-auto pr-2">
        <div className="glass-panel p-4 rounded-xl">
          <h3 className="font-bold mb-4 flex items-center gap-2 text-sm uppercase tracking-wider text-slate-400">
            <Filter className="w-4 h-4" /> Filters
          </h3>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Category</label>
              <div className="space-y-2">
                {['Development', 'Design', 'AI / ML', 'Writing', 'Marketing'].map(c => (
                  <label key={c} className="flex items-center space-x-2 text-sm text-slate-300 cursor-pointer hover:text-white">
                    <input type="checkbox" className="rounded border-slate-600 bg-slate-800 text-neon-purple focus:ring-neon-purple" />
                    <span>{c}</span>
                  </label>
                ))}
              </div>
            </div>
            <div>
               <label className="text-sm font-medium mb-2 block">Budget Range</label>
               <input type="range" className="w-full h-1 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-neon-purple" />
               <div className="flex justify-between text-xs text-slate-500 mt-1">
                 <span>$100</span>
                 <span>$10k+</span>
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* Listings */}
      <div className="flex-1 overflow-y-auto pb-20">
        <div className="flex justify-between items-center mb-6">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search for projects..." 
              className="w-full bg-white/5 border border-white/10 rounded-full py-2 pl-10 pr-4 focus:outline-none focus:border-neon-blue transition-colors"
            />
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-400">
            <span>Sort by:</span>
            <select className="bg-transparent border-none text-white focus:ring-0 cursor-pointer">
              <option>Relevance</option>
              <option>Newest</option>
              <option>Budget: High to Low</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {jobs.map(job => (
            <div key={job.id} className="glass-panel p-6 rounded-2xl group hover:border-neon-purple/50 transition-all duration-300 hover:-translate-y-1">
              <div className="flex justify-between items-start mb-4">
                <div className="px-2 py-1 bg-white/5 rounded text-xs text-slate-300 border border-white/5">{job.client}</div>
                {job.match > 90 && (
                   <span className="flex items-center gap-1 text-xs font-bold text-neon-cyan bg-neon-cyan/10 px-2 py-1 rounded-full border border-neon-cyan/20">
                     <Sparkles className="w-3 h-3" /> {job.match}% Match
                   </span>
                )}
              </div>
              <h3 className="font-bold text-xl mb-2 group-hover:text-neon-purple transition-colors">{job.title}</h3>
              <p className="text-sm text-slate-400 mb-6 line-clamp-2">{job.description}</p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {job.tags.map(tag => (
                  <span key={tag} className="text-xs px-2 py-1 rounded bg-white/5 text-slate-400">{tag}</span>
                ))}
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-white/5">
                <div>
                  <p className="text-xs text-slate-500">Budget</p>
                  <p className="font-bold font-mono text-lg">${job.budget.toLocaleString()}</p>
                </div>
                <button className="p-2 rounded-full bg-white text-bg-primary hover:bg-neon-cyan transition-colors">
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};