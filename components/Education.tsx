import React from 'react';
import { PlayCircle, Clock, Star, Users, Award, BookOpen, Filter } from 'lucide-react';

export const Education: React.FC = () => {
  const courses = [
    { id: 1, title: 'Advanced WebGL & Three.js', author: 'Creative Coding Academy', rating: 4.8, students: 1200, duration: '12h 30m', level: 'Advanced', price: 'Free', img: 'https://picsum.photos/400/250?random=10' },
    { id: 2, title: 'Mastering AI Integration', author: 'TechFuture Labs', rating: 4.9, students: 850, duration: '8h 15m', level: 'Intermediate', price: '$49', img: 'https://picsum.photos/400/250?random=11' },
    { id: 3, title: 'Freelance Business 101', author: 'TalentSphere Originals', rating: 4.7, students: 3400, duration: '4h', level: 'Beginner', price: 'Free', img: 'https://picsum.photos/400/250?random=12' },
    { id: 4, title: 'Solidity for DeFi', author: 'Blockchain Edu', rating: 4.6, students: 500, duration: '16h', level: 'Advanced', price: '$89', img: 'https://picsum.photos/400/250?random=13' },
    { id: 5, title: 'Cyberpunk UI Design', author: 'Design Masters', rating: 4.9, students: 2100, duration: '6h 45m', level: 'Intermediate', price: '$29', img: 'https://picsum.photos/400/250?random=14' },
    { id: 6, title: 'React Performance', author: 'Frontend Pro', rating: 4.8, students: 1500, duration: '5h', level: 'Advanced', price: 'Free', img: 'https://picsum.photos/400/250?random=15' },
  ];

  return (
    <div className="animate-in fade-in duration-500 pb-10">
      <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4">
        <div>
           <h1 className="text-3xl font-bold font-display flex items-center gap-3">
             <Award className="w-8 h-8 text-neon-purple" /> 
             Learning Hub
           </h1>
           <p className="text-slate-400">Upgrade your skills to unlock higher paying contracts</p>
        </div>
        <div className="glass-panel p-1 rounded-lg flex items-center bg-bg-secondary/50">
           <button className="px-4 py-2 bg-neon-purple text-white rounded-md text-sm font-bold shadow-lg">All Courses</button>
           <button className="px-4 py-2 hover:bg-white/5 text-slate-400 rounded-md text-sm transition-colors">My Learning</button>
           <button className="px-4 py-2 hover:bg-white/5 text-slate-400 rounded-md text-sm transition-colors">Saved</button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Filters Sidebar */}
        <div className="w-full lg:w-64 space-y-6">
           <div className="glass-panel p-4 rounded-xl">
             <div className="flex items-center gap-2 mb-4 text-sm font-bold uppercase tracking-wider text-slate-500">
               <Filter className="w-4 h-4" /> Filters
             </div>
             <div className="space-y-4">
               <div>
                 <label className="text-sm font-bold mb-2 block">Level</label>
                 <div className="space-y-2">
                   {['Beginner', 'Intermediate', 'Advanced'].map(l => (
                     <label key={l} className="flex items-center space-x-2 text-sm text-slate-400 hover:text-white cursor-pointer">
                       <input type="checkbox" className="rounded bg-slate-800 border-slate-600 text-neon-purple" />
                       <span>{l}</span>
                     </label>
                   ))}
                 </div>
               </div>
               <div>
                 <label className="text-sm font-bold mb-2 block">Price</label>
                 <div className="space-y-2">
                   {['Free', 'Paid'].map(l => (
                     <label key={l} className="flex items-center space-x-2 text-sm text-slate-400 hover:text-white cursor-pointer">
                       <input type="checkbox" className="rounded bg-slate-800 border-slate-600 text-neon-purple" />
                       <span>{l}</span>
                     </label>
                   ))}
                 </div>
               </div>
             </div>
           </div>
        </div>

        {/* Course Grid */}
        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
           {courses.map(course => (
             <div key={course.id} className="glass-panel rounded-2xl overflow-hidden group hover:border-neon-purple/50 transition-all duration-300 flex flex-col">
               <div className="relative h-40 overflow-hidden">
                 <img src={course.img} alt={course.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                 <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                   <PlayCircle className="w-12 h-12 text-white opacity-0 group-hover:opacity-100 transition-all transform scale-50 group-hover:scale-100" />
                 </div>
                 <span className="absolute top-2 right-2 px-2 py-1 bg-black/60 backdrop-blur rounded text-xs font-bold text-white">
                   {course.level}
                 </span>
               </div>
               
               <div className="p-5 flex-1 flex flex-col">
                 <h3 className="font-bold text-lg mb-1 leading-tight group-hover:text-neon-purple transition-colors">{course.title}</h3>
                 <p className="text-xs text-slate-400 mb-4">by {course.author}</p>
                 
                 <div className="flex items-center gap-4 text-xs text-slate-400 mb-6">
                   <span className="flex items-center gap-1"><Star className="w-3 h-3 text-yellow-500 fill-current" /> {course.rating}</span>
                   <span className="flex items-center gap-1"><Users className="w-3 h-3" /> {course.students}</span>
                   <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {course.duration}</span>
                 </div>

                 <div className="mt-auto flex items-center justify-between pt-4 border-t border-white/5">
                   <span className={`font-bold ${course.price === 'Free' ? 'text-green-400' : 'text-white'}`}>{course.price}</span>
                   <button className="text-xs font-bold text-neon-cyan hover:underline">Enroll Now</button>
                 </div>
               </div>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
};
